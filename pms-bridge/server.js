const express = require('express');
const sql = require('mssql');
const cors = require('cors');
require('dotenv').config({ path: '../.env' });

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.PMS_API_SECRET || 'divine_view_secret_key_2026';
const HOTEL_ID = parseInt(process.env.HOTEL_ID || '1000001', 10);
const BRANCH_ID = parseInt(process.env.BRANCH_ID || '1', 10);
const FYEAR_ID = parseInt(process.env.FYEAR_ID || '1', 10);

// Database Configuration for local SQLEXPRESS
const dbConfig = {
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_NAME || 'DV_20212022',
  options: {
    instanceName: 'SQLEXPRESS',
    trustServerCertificate: true,
    integratedSecurity: true // Uses local Windows Authentication
  }
};

// Security Middleware: Validate API Key
app.use((req, res, next) => {
  if (req.path === '/health') return next();
  const clientKey = req.headers['x-api-key'] || req.headers['authorization']?.replace('Bearer ', '');
  if (!clientKey || clientKey !== API_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Invalid or missing API Key' });
  }
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'online', hotel: 'HOTEL DIVINE VIEW', timestamp: new Date() });
});

// 1. Live Room Availability
app.post('/api/pms/availability', async (req, res) => {
  const { checkInDate, checkOutDate } = req.body;
  if (!checkInDate || !checkOutDate) {
    return res.status(400).json({ success: false, message: 'checkInDate and checkOutDate are required' });
  }

  try {
    const pool = await sql.connect(dbConfig);
    const query = `
      SELECT 
        t.TypeId AS roomTypeId,
        t.TypeName AS categoryName,
        t.ShortName AS shortCode,
        COUNT(r.RID) AS totalRooms,
        COUNT(r.RID) - COUNT(booked.RoomID) AS availableRooms,
        d.Rate AS nightlyBaseRate,
        d.ExtraBedCharge AS extraBedCharge
      FROM M_RoomType t
      JOIN M_RoomMaster r ON t.TypeId = r.RoomType AND r.ActiveStatus = 'Y'
      LEFT JOIN M_RoomRateTypeDetails d ON t.TypeId = d.RateTypeId AND d.ActiveStatus = 'Y'
      LEFT JOIN (
        SELECT DISTINCT a.RoomID 
        FROM M_AdvanceBookingMasterRoomDetails a
        JOIN M_AdvanceBookingMaster b ON a.RegID = b.RegID AND a.HotelID = b.HotelID
        WHERE a.ActiveStatus = 'Y' AND a.DeleteStatus = 'N' AND b.ConfirmStatus = 'B'
          AND @CheckIn < b.CheckOutDate AND @CheckOut > b.CheckInDate
        UNION
        SELECT DISTINCT g.RoomID
        FROM M_GuestRegistrationMasterRoomDetails g
        JOIN M_GuestRegistrationMaster gm ON g.RegID = gm.RegID
        WHERE g.ActiveStatus = 'Y' AND g.DeleteStatus = 'N' AND g.RegStatus = 'B'
          AND @CheckIn < gm.CheckOutDate AND @CheckOut > gm.CheckInDate
      ) booked ON r.RID = booked.RoomID
      WHERE t.ActiveStatus = 'Y'
      GROUP BY t.TypeId, t.TypeName, t.ShortName, d.Rate, d.ExtraBedCharge
      ORDER BY d.Rate ASC
    `;

    const request = pool.request();
    request.input('CheckIn', sql.Date, checkInDate);
    request.input('CheckOut', sql.Date, checkOutDate);
    const result = await request.query(query);

    const nights = Math.max(1, Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24)));

    const categories = result.recordset.map(row => {
      const baseTotal = row.nightlyBaseRate * nights;
      const gst = baseTotal * 0.05;
      return {
        roomTypeId: row.roomTypeId,
        categoryName: row.categoryName,
        shortCode: row.shortCode,
        totalRooms: row.totalRooms,
        availableRooms: Math.max(0, row.availableRooms),
        isAvailable: row.availableRooms > 0,
        nightlyBaseRate: row.nightlyBaseRate,
        extraBedCharge: row.extraBedCharge,
        nights,
        totalBaseRate: baseTotal,
        gstPercent: 5.0,
        gstAmount: gst,
        totalAmount: baseTotal + gst
      };
    });

    res.json({
      success: true,
      hotelId: HOTEL_ID,
      hotelName: 'HOTEL DIVINE VIEW',
      stay: { checkInDate, checkOutDate, nights },
      categories
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. Direct PMS Booking Insertion (Atomic Transaction)
app.post('/api/pms/bookings/create', async (req, res) => {
  const { websiteBookingId, guest, stay, rooms, payment } = req.body;

  const pool = await sql.connect(dbConfig);
  const transaction = new sql.Transaction(pool);

  try {
    await transaction.begin();

    // 1. Generate RegID & RegNo
    const idReq = new sql.Request(transaction);
    const idRes = await idReq.query('SELECT ISNULL(MAX(RegID), 0) + 1 AS NewRegID FROM M_AdvanceBookingMaster');
    const newRegId = idRes.recordset[0].NewRegID;
    const regNo = 'BA/' + String(newRegId).padStart(8, '0');

    // 2. Insert Header
    const headReq = new sql.Request(transaction);
    headReq.input('BranchID', sql.Int, BRANCH_ID);
    headReq.input('HotelID', sql.Int, HOTEL_ID);
    headReq.input('RegID', sql.BigInt, newRegId);
    headReq.input('RegNo', sql.VarChar, regNo);
    headReq.input('CheckInDate', sql.Date, stay.checkInDate);
    headReq.input('CheckInTime', sql.VarChar, stay.checkInTime || '12:00:00');
    headReq.input('Nights', sql.Int, stay.nights);
    headReq.input('CheckOutDate', sql.Date, stay.checkOutDate);
    headReq.input('CheckOutTime', sql.VarChar, stay.checkOutTime || '12:00:00');
    headReq.input('NoOfRooms', sql.Int, rooms.length);
    headReq.input('TotalAmount', sql.Decimal(10, 2), payment.totalBookingAmount);
    headReq.input('Tax', sql.Decimal(10, 2), payment.totalBookingAmount * 0.05 / 1.05);
    headReq.input('PaidAmount', sql.Decimal(10, 2), payment.amountPaid);
    headReq.input('GuestTitle', sql.VarChar, guest.title || 'Mr.');
    headReq.input('GuestName', sql.VarChar, guest.name);
    headReq.input('Gender', sql.Char(1), guest.gender || 'M');
    headReq.input('ContactNo', sql.VarChar, guest.mobile);
    headReq.input('Email', sql.VarChar, guest.email);
    headReq.input('Address', sql.VarChar, guest.address || '');
    headReq.input('CityID', sql.Int, guest.cityId || 1727);
    headReq.input('StateID', sql.Int, guest.stateId || 4);
    headReq.input('CountryID', sql.Int, guest.countryId || 1);
    headReq.input('PinCode', sql.VarChar, guest.pinCode || '');
    headReq.input('TotalPax', sql.Int, stay.totalPax || 2);
    headReq.input('PlanID', sql.Int, stay.planId || 1);
    headReq.input('WebBookingID', sql.VarChar, websiteBookingId);
    headReq.input('SpecialInstruction', sql.VarChar, stay.specialInstructions || '');
    headReq.input('FYearID', sql.Int, FYEAR_ID);

    await headReq.query(`
      INSERT INTO M_AdvanceBookingMaster (
        BranchID, HotelID, RegID, RegNo, RegStatus, 
        CheckInDate, CheckInTime, NoOfCheckOutDays, CheckOutDate, CheckOutTime,
        NoOfRoom, TotalAmount, Tax, PaidAmount, GuestType,
        GuestNameTitle, GuestName, Gender, ContactNo, E_Mail, Address, 
        CityID, StateID, CountryID, PinCode,
        TotalPax, FoodPlanID, ConfirmStatus, ActiveStatus, DeleteStatus,
        Booking_Through, WebSiteBookingID, EntryType, BookingDate, BookingTime,
        SpecialInstruction, RTS, FYearID
      ) VALUES (
        @BranchID, @HotelID, @RegID, @RegNo, 'P',
        @CheckInDate, @CheckInTime, @Nights, @CheckOutDate, @CheckOutTime,
        @NoOfRooms, @TotalAmount, @Tax, @PaidAmount, 'Individual',
        @GuestTitle, @GuestName, @Gender, @ContactNo, @Email, @Address,
        @CityID, @StateID, @CountryID, @PinCode,
        @TotalPax, @PlanID, 'B', 'Y', 'N',
        0, @WebBookingID, 'Website', CAST(GETDATE() AS DATE), CAST(GETDATE() AS TIME),
        @SpecialInstruction, GETDATE(), @FYearID
      )
    `);

    // 3. Insert Room Lines
    for (const r of rooms) {
      const roomReq = new sql.Request(transaction);
      roomReq.input('BranchID', sql.Int, BRANCH_ID);
      roomReq.input('HotelID', sql.Int, HOTEL_ID);
      roomReq.input('RegID', sql.BigInt, newRegId);
      roomReq.input('RoomTypeID', sql.Int, r.roomTypeId);
      roomReq.input('RoomType', sql.VarChar, r.roomTypeName);
      roomReq.input('Pax', sql.Int, r.pax || 2);
      roomReq.input('ExtraBeds', sql.Int, r.extraBeds || 0);
      roomReq.input('Rate', sql.Decimal(10, 2), r.nightlyRate);
      roomReq.input('GST', sql.Decimal(10, 2), r.gstPercentage || 5.0);
      roomReq.input('GSTAmount', sql.Decimal(10, 2), r.lineTotal * 0.05 / 1.05);
      roomReq.input('Amount', sql.Decimal(10, 2), r.lineTotal);
      roomReq.input('CheckInDate', sql.Date, stay.checkInDate);
      roomReq.input('CheckOutDate', sql.Date, stay.checkOutDate);
      roomReq.input('FYearID', sql.Int, FYEAR_ID);

      await roomReq.query(`
        INSERT INTO M_AdvanceBookingMasterRoomDetails (
          BranchID, HotelID, RegID, RegGroup, RoomTypeID, RoomType,
          ACID, AC, Pax, EBed, EPax, Rate, Disc, DiscAmount, GST, GSTAmount, Amount,
          RoomCheckIn, RoomCheckOut, RegStatus, ActiveStatus, DeleteStatus,
          RTS, FYearID, Occupancy, NoofGuest, NoofChild, NoofRoom, EntryType
        ) VALUES (
          @BranchID, @HotelID, @RegID, 'G1', @RoomTypeID, @RoomType,
          'Y', 'AC', @Pax, @ExtraBeds, 0, @Rate, 0, 0, @GST, @GSTAmount, @Amount,
          @CheckInDate, @CheckOutDate, 'P', 'Y', 'N',
          GETDATE(), @FYearID, 'Double', @Pax, 0, 1, 'Website'
        )
      `);
    }

    // 4. Insert Advance Money Receipt
    let receiptNo = null;
    if (payment.amountPaid > 0) {
      const recIdReq = new sql.Request(transaction);
      const recIdRes = await recIdReq.query('SELECT ISNULL(MAX(ReceiptID), 0) + 1 AS NewReceiptID FROM Trn_HMoneyReceipt');
      const newRecId = recIdRes.recordset[0].NewReceiptID;
      receiptNo = 'RSM/' + String(newRecId).padStart(8, '0');

      const recReq = new sql.Request(transaction);
      recReq.input('BranchID', sql.Int, BRANCH_ID);
      recReq.input('HotelID', sql.Int, HOTEL_ID);
      recReq.input('ReceiptID', sql.BigInt, newRecId);
      recReq.input('ReceiptNo', sql.VarChar, receiptNo);
      recReq.input('RegIDStr', sql.VarChar, String(newRegId));
      recReq.input('RegNo', sql.VarChar, regNo);
      recReq.input('GuestName', sql.VarChar, guest.name);
      recReq.input('RecAmount', sql.Decimal(10, 2), payment.amountPaid);
      recReq.input('TxnNo', sql.VarChar, payment.transactionId || 'ONLINE_PAY');
      recReq.input('FYearID', sql.Int, FYEAR_ID);
      recReq.input('AdvBookingID', sql.Int, newRegId);

      await recReq.query(`
        INSERT INTO Trn_HMoneyReceipt (
          BranchID, HotelID, ReceiptID, ReceiptNo, BookingRefID, BookingRefNo,
          ReceiptDate, ReceiptTime, ReceiptType, RoomID, GuestName, RegNo,
          GrossAmount, TotalDiscAmount, RecAmount, MOD,
          Chq_TransDate, Chq_TransNo, Remarks, ReceiptCancel,
          ActiveStatus, DeleteStatus, UserID, RTS, FYearID,
          AdvanceBookingID, AdvanceBookingNo, EntryType
        ) VALUES (
          @BranchID, @HotelID, @ReceiptID, @ReceiptNo, @RegIDStr, @RegNo,
          CAST(GETDATE() AS DATE), CAST(GETDATE() AS TIME), 'BA', 0, @GuestName, @RegNo,
          @RecAmount, 0, @RecAmount, 'ON',
          GETDATE(), @TxnNo, 'Online Website Booking Payment', 'N',
          'Y', 'N', 1, GETDATE(), @FYearID,
          @AdvBookingID, @RegNo, 'W'
        )
      `);
    }

    await transaction.commit();

    res.status(201).json({
      success: true,
      message: 'Reservation confirmed and posted to PMS successfully',
      pmsBooking: {
        regId: newRegId,
        regNo: regNo,
        websiteBookingId,
        guestName: guest.name,
        checkInDate: stay.checkInDate,
        checkOutDate: stay.checkOutDate,
        nights: stay.nights,
        totalAmount: payment.totalBookingAmount,
        paidAmount: payment.amountPaid,
        balanceDue: Math.max(0, payment.totalBookingAmount - payment.amountPaid),
        receiptNo
      }
    });

  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Yashraj PMS Direct API Bridge running on port ${PORT}`));
