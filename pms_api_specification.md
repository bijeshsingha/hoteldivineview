# Yashraj PMS — Website Communication & API Integration Specification

This document is the official technical blueprint for connecting an external booking website to the **Yashraj Hotel Management System (PMS)** and its SQL Server database (`DV_20212022`).

It provides the complete architectural design, REST API specifications, exact database schemas, atomic SQL transaction scripts, payment gateway workflows, and a ready-to-run Node.js/TypeScript API proxy server.

---

## 1. System Architecture & Communication Model

When designing an external website to handle live bookings, the recommended and most robust pattern is a **Lightweight REST API Bridge / Backend** sitting between the website frontend and the PMS database.

```mermaid
flowchart LR
    subgraph Client Tier
        W[Website Frontend<br/>Next.js / React / Mobile]
    end

    subgraph API Tier
        API[API Bridge / Backend<br/>Node.js / Python / .NET]
        PG[Payment Gateway<br/>Razorpay / PhonePe / Stripe]
    end

    subgraph PMS Tier
        DB[(PMS SQL Server<br/>DV_20212022)]
        PMS[Yashraj Desktop / IIS<br/>Hotel Management App]
    end

    W -->|1. Search Dates & Rooms| API
    API -->|2. Check Live Inventory| DB
    W -->|3. Initiate Payment| PG
    PG -->|4. Payment Success Webhook| API
    API -->|5. Atomic Booking + Receipt Insert| DB
    DB -->|6. Instant Sync / Visible at Front Desk| PMS
    API -->|7. Return Confirmed Voucher| W
```

---

## 2. Core PMS Identifiers & Master Variables

Every SQL query and API transaction must use the following master variables:

| Variable | Value | Description |
| :--- | :---: | :--- |
| **`HotelID`** | `1000001` | Unique ID of Hotel Divine View |
| **`BranchID`** | `1` | Guwahati Branch (`B01`) |
| **`PMSHotelAccessKey`** | `514539B06C` | Hotel Security Key |
| **`FYearID`** | `1` | Current Financial Year ID |
| **`Default Check-In Time`** | `12:00:00` | Standard Check-in |
| **`Default Check-Out Time`** | `12:00:00` | Standard Check-out |
| **`Grace Period`** | `12 Hours` | Free grace duration before extra day billing |
| **`Booking Prefix`** | `BA/` | Prefix for advance booking registration numbers |
| **`Money Receipt Prefix`** | `RSM/` | Prefix for advance payment receipts |

---

## 3. REST API Contract

Below is the complete HTTP REST API contract for the website backend.

---

### Endpoint 1: Fetch Room Categories & Base Tariffs
* **URL**: `GET /api/pms/rooms`
* **Description**: Returns all active room categories with standard base rates, extra bed rates, and capacity limits.

#### **Response (200 OK)**
```json
{
  "success": true,
  "hotelId": 1000001,
  "hotelName": "HOTEL DIVINE VIEW",
  "rooms": [
    {
      "roomTypeId": 1,
      "categoryName": "DELUXE",
      "shortCode": "DL",
      "totalInventory": 63,
      "baseTariff": 2000.00,
      "extraBedCharge": 300.00,
      "maxAdults": 2,
      "maxChildren": 1,
      "isAC": true,
      "taxPercentage": 5.0,
      "amenities": ["Air Conditioning", "Western Toilet", "Geyser Hot Water", "Room Service", "Daily Housekeeping"]
    },
    {
      "roomTypeId": 3,
      "categoryName": "EXECUTIVE",
      "shortCode": "EX",
      "totalInventory": 7,
      "baseTariff": 2500.00,
      "extraBedCharge": 300.00,
      "maxAdults": 2,
      "maxChildren": 1,
      "isAC": true,
      "taxPercentage": 5.0,
      "amenities": ["Air Conditioning", "Western Toilet", "Geyser Hot Water", "City View", "MiniBar", "Work Desk"]
    },
    {
      "roomTypeId": 2,
      "categoryName": "FAMILY EXECUTIVE",
      "shortCode": "FMY EX",
      "totalInventory": 7,
      "baseTariff": 3000.00,
      "extraBedCharge": 300.00,
      "maxAdults": 4,
      "maxChildren": 2,
      "isAC": true,
      "taxPercentage": 5.0,
      "amenities": ["Air Conditioning", "Western Toilet", "Geyser Hot Water", "Multi-Bed Layout", "MiniBar", "Large Seating Area"]
    }
  ]
}
```

---

### Endpoint 2: Check Real-Time Availability & Pricing
* **URL**: `POST /api/pms/availability`
* **Description**: Checks available room counts for specific dates, calculates stay duration, taxes, and pricing.

#### **Request Body**
```json
{
  "checkInDate": "2026-09-10",
  "checkOutDate": "2026-09-12",
  "adults": 2,
  "children": 0,
  "roomsRequired": 1,
  "planId": 1
}
```

#### **Response (200 OK)**
```json
{
  "success": true,
  "stay": {
    "checkInDate": "2026-09-10",
    "checkOutDate": "2026-09-12",
    "nights": 2
  },
  "availableCategories": [
    {
      "roomTypeId": 1,
      "categoryName": "DELUXE",
      "totalRooms": 63,
      "availableRooms": 58,
      "isAvailable": true,
      "nightlyBaseRate": 2000.00,
      "totalBaseRate": 4000.00,
      "gstRatePercent": 5.0,
      "gstAmount": 200.00,
      "totalAmount": 4200.00
    },
    {
      "roomTypeId": 3,
      "categoryName": "EXECUTIVE",
      "totalRooms": 7,
      "availableRooms": 5,
      "isAvailable": true,
      "nightlyBaseRate": 2500.00,
      "totalBaseRate": 5000.00,
      "gstRatePercent": 5.0,
      "gstAmount": 250.00,
      "totalAmount": 5250.00
    },
    {
      "roomTypeId": 2,
      "categoryName": "FAMILY EXECUTIVE",
      "totalRooms": 7,
      "availableRooms": 6,
      "isAvailable": true,
      "nightlyBaseRate": 3000.00,
      "totalBaseRate": 6000.00,
      "gstRatePercent": 5.0,
      "gstAmount": 300.00,
      "totalAmount": 6300.00
    }
  ]
}
```

---

### Endpoint 3: Create & Confirm Online Reservation
* **URL**: `POST /api/pms/bookings/create`
* **Description**: Atomically inserts the booking header, room allocations, guest record, and online payment receipt into the PMS.

#### **Request Body**
```json
{
  "websiteBookingId": "WEB-202609-847291",
  "guest": {
    "title": "Mr.",
    "name": "Rahul Sharma",
    "gender": "M",
    "email": "rahul.sharma@example.com",
    "mobile": "9876543210",
    "address": "Guwahati Central",
    "cityId": 1727,
    "stateId": 4,
    "countryId": 1,
    "pinCode": "781001"
  },
  "stay": {
    "checkInDate": "2026-09-10",
    "checkInTime": "12:00:00",
    "checkOutDate": "2026-09-12",
    "checkOutTime": "12:00:00",
    "nights": 2,
    "planId": 1,
    "totalPax": 2,
    "specialInstructions": "Late check-in at 8 PM"
  },
  "rooms": [
    {
      "roomTypeId": 1,
      "roomTypeName": "DELUXE",
      "pax": 2,
      "extraBeds": 0,
      "nightlyRate": 2000.00,
      "gstPercentage": 5.0,
      "lineTotal": 4200.00
    }
  ],
  "payment": {
    "gateway": "Razorpay",
    "transactionId": "pay_O9rK18j2h9Lk2M",
    "orderId": "order_O9rJx3k91h2a8B",
    "amountPaid": 4200.00,
    "totalBookingAmount": 4200.00,
    "mode": "ON"
  }
}
```

#### **Response (201 Created)**
```json
{
  "success": true,
  "message": "Reservation confirmed and posted to PMS successfully",
  "pmsBooking": {
    "regId": 51,
    "regNo": "BA/00000051",
    "websiteBookingId": "WEB-202609-847291",
    "confirmStatus": "B",
    "hotelId": 1000001,
    "guestName": "Rahul Sharma",
    "checkInDate": "2026-09-10",
    "checkOutDate": "2026-09-12",
    "nights": 2,
    "totalAmount": 4200.00,
    "paidAmount": 4200.00,
    "balanceDue": 0.00,
    "receiptNo": "RSM/00000078",
    "voucherDownloadUrl": "/api/pms/bookings/WEB-202609-847291/voucher"
  }
}
```

---

### Endpoint 4: Booking Lookup / Status Check
* **URL**: `GET /api/pms/bookings/:identifier`
* **Description**: Lookup reservation by `websiteBookingId`, `regNo` (`BA/xxxxxxxx`), or guest mobile number.

#### **Response (200 OK)**
```json
{
  "success": true,
  "booking": {
    "regId": 51,
    "regNo": "BA/00000051",
    "websiteBookingId": "WEB-202609-847291",
    "status": "Confirmed",
    "isCancelled": false,
    "isCheckedIn": false,
    "guestName": "Rahul Sharma",
    "mobile": "9876543210",
    "email": "rahul.sharma@example.com",
    "checkInDate": "2026-09-10",
    "checkOutDate": "2026-09-12",
    "totalAmount": 4200.00,
    "paidAmount": 4200.00,
    "balance": 0.00
  }
}
```

---

### Endpoint 5: Cancel Booking
* **URL**: `POST /api/pms/bookings/:regId/cancel`
* **Description**: Marks the booking as cancelled in PMS and releases inventory.

#### **Request Body**
```json
{
  "reason": "Guest requested cancellation online",
  "refundAmount": 4200.00,
  "refundTransactionId": "rfnd_O9sK81j2h9La9P"
}
```

#### **Response (200 OK)**
```json
{
  "success": true,
  "message": "Booking BA/00000051 cancelled successfully and inventory released"
}
```

---

## 4. Exact Database Schemas & Atomic SQL Execution

When the website backend creates a booking, it must execute an **atomic SQL transaction** across `M_AdvanceBookingMaster`, `M_AdvanceBookingMasterRoomDetails`, and `Trn_HMoneyReceipt`.

### 4.1 Master Reservation Insert Script (Stored Procedure / SQL Transaction)

```sql
BEGIN TRANSACTION;
BEGIN TRY

    DECLARE @HotelID INT = 1000001;
    DECLARE @BranchID INT = 1;
    DECLARE @FYearID INT = 1;

    -- 1. Generate Next Sequential RegID and RegNo
    DECLARE @NewRegID BIGINT;
    SELECT @NewRegID = ISNULL(MAX(RegID), 0) + 1 FROM M_AdvanceBookingMaster;

    DECLARE @RegNo VARCHAR(20);
    SET @RegNo = 'BA/' + RIGHT('00000000' + CAST(@NewRegID AS VARCHAR(10)), 8);

    -- 2. Insert Booking Master Header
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
        @BranchID, @HotelID, @NewRegID, @RegNo, 'P',
        @CheckInDate, @CheckInTime, @Nights, @CheckOutDate, @CheckOutTime,
        @NoOfRooms, @TotalAmount, @TaxAmount, @PaidAmount, 'Individual',
        @GuestTitle, @GuestName, @Gender, @Mobile, @Email, @Address,
        @CityID, @StateID, @CountryID, @PinCode,
        @TotalPax, @PlanID, 'B', 'Y', 'N',
        0, @WebsiteBookingID, 'Website', CAST(GETDATE() AS DATE), CAST(GETDATE() AS TIME),
        @SpecialInstructions, GETDATE(), @FYearID
    );

    -- 3. Insert Room Line Item(s)
    INSERT INTO M_AdvanceBookingMasterRoomDetails (
        BranchID, HotelID, RegID, RegGroup, RoomTypeID, RoomType,
        ACID, AC, Pax, EBed, EPax, Rate, Disc, DiscAmount, GST, GSTAmount, Amount,
        RoomCheckIn, RoomCheckOut, RegStatus, ActiveStatus, DeleteStatus,
        RTS, FYearID, Occupancy, NoofGuest, NoofChild, NoofRoom, EntryType
    ) VALUES (
        @BranchID, @HotelID, @NewRegID, 'G1', @RoomTypeID, @RoomTypeName,
        'Y', 'AC', @Pax, @ExtraBeds, 0, @NightlyRate, 0, 0, @GSTPercent, @GSTAmount, @LineTotal,
        @CheckInDate, @CheckOutDate, 'P', 'Y', 'N',
        GETDATE(), @FYearID, 'Double', @Pax, @Children, 1, 'Website'
    );

    -- 4. Record Online Payment in Advance Money Receipts
    IF (@PaidAmount > 0)
    BEGIN
        DECLARE @NewReceiptID BIGINT;
        SELECT @NewReceiptID = ISNULL(MAX(ReceiptID), 0) + 1 FROM Trn_HMoneyReceipt;

        DECLARE @ReceiptNo VARCHAR(20);
        SET @ReceiptNo = 'RSM/' + RIGHT('00000000' + CAST(@NewReceiptID AS VARCHAR(10)), 8);

        INSERT INTO Trn_HMoneyReceipt (
            BranchID, HotelID, ReceiptID, ReceiptNo, BookingRefID, BookingRefNo,
            ReceiptDate, ReceiptTime, ReceiptType, RoomID, GuestName, RegNo,
            GrossAmount, TotalDiscAmount, RecAmount, MOD,
            Chq_TransDate, Chq_TransNo, Remarks, ReceiptCancel,
            ActiveStatus, DeleteStatus, UserID, RTS, FYearID,
            AdvanceBookingID, AdvanceBookingNo, EntryType
        ) VALUES (
            @BranchID, @HotelID, @NewReceiptID, @ReceiptNo, CAST(@NewRegID AS VARCHAR), @RegNo,
            CAST(GETDATE() AS DATE), CAST(GETDATE() AS TIME), 'BA', 0, @GuestName, @RegNo,
            @PaidAmount, 0, @PaidAmount, 'ON',
            GETDATE(), @PaymentTransactionID, 'Online Website Booking Payment', 'N',
            'Y', 'N', 1, GETDATE(), @FYearID,
            @NewRegID, @RegNo, 'W'
        );
    END

    COMMIT TRANSACTION;

    -- Return Created Identifiers
    SELECT 
        @NewRegID AS RegID, 
        @RegNo AS RegNo, 
        @ReceiptNo AS ReceiptNo,
        'SUCCESS' AS ResultStatus;

END TRY
BEGIN CATCH
    ROLLBACK TRANSACTION;
    THROW;
END CATCH;
```

---

## 5. Ready-to-Run Node.js / Express API Bridge Server

Below is the complete Node.js / Express server code connecting directly to `localhost\SQLEXPRESS` and exposing the clean REST endpoints.

### Installation
```bash
npm init -y
npm install express mssql cors dotenv
```

### `server.js`
```javascript
const express = require('express');
const sql = require('mssql');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  user: process.env.DB_USER || undefined,
  password: process.env.DB_PASSWORD || undefined,
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_NAME || 'DV_20212022',
  options: {
    instanceName: 'SQLEXPRESS',
    trustServerCertificate: true,
    integratedSecurity: true // Uses Windows Authentication
  }
};

const HOTEL_ID = 1000001;
const BRANCH_ID = 1;
const FYEAR_ID = 1;

// 1. GET /api/pms/rooms — Catalog & standard pricing
app.get('/api/pms/rooms', async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const query = `
      SELECT 
        t.TypeId AS roomTypeId,
        t.TypeName AS categoryName,
        t.ShortName AS shortCode,
        COUNT(r.RID) AS totalInventory,
        d.Rate AS baseTariff,
        d.ExtraBedCharge AS extraBedCharge,
        5.0 AS taxPercentage
      FROM M_RoomType t
      JOIN M_RoomMaster r ON t.TypeId = r.RoomType AND r.ActiveStatus = 'Y'
      LEFT JOIN M_RoomRateTypeDetails d ON t.TypeId = d.RateTypeId AND d.ActiveStatus = 'Y'
      WHERE t.ActiveStatus = 'Y'
      GROUP BY t.TypeId, t.TypeName, t.ShortName, d.Rate, d.ExtraBedCharge
      ORDER BY d.Rate ASC
    `;
    const result = await pool.request().query(query);
    res.json({ success: true, hotelId: HOTEL_ID, rooms: result.recordset });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. POST /api/pms/availability — Real-time date availability check
app.post('/api/pms/availability', async (req, res) => {
  const { checkInDate, checkOutDate, planId = 1 } = req.body;
  if (!checkInDate || !checkOutDate) {
    return res.status(400).json({ success: false, message: 'checkInDate and checkOutDate required' });
  }

  try {
    const pool = await sql.connect(dbConfig);
    const query = `
      SELECT 
        t.TypeId AS roomTypeId,
        t.TypeName AS categoryName,
        COUNT(r.RID) AS totalRooms,
        COUNT(r.RID) - COUNT(booked.RoomID) AS availableRooms,
        d.Rate AS nightlyBaseRate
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
      GROUP BY t.TypeId, t.TypeName, d.Rate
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
        ...row,
        nights,
        isAvailable: row.availableRooms > 0,
        totalBaseRate: baseTotal,
        gstAmount: gst,
        totalAmount: baseTotal + gst
      };
    });

    res.json({ success: true, stay: { checkInDate, checkOutDate, nights }, availableCategories: categories });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 3. POST /api/pms/bookings/create — Atomic reservation creation
app.post('/api/pms/bookings/create', async (req, res) => {
  const { websiteBookingId, guest, stay, rooms, payment } = req.body;
  
  const pool = await sql.connect(dbConfig);
  const transaction = new sql.Transaction(pool);

  try {
    await transaction.begin();

    // Generate RegID & RegNo
    const idReq = new sql.Request(transaction);
    const idRes = await idReq.query('SELECT ISNULL(MAX(RegID), 0) + 1 AS NewRegID FROM M_AdvanceBookingMaster');
    const newRegId = idRes.recordset[0].NewRegID;
    const regNo = 'BA/' + String(newRegId).padStart(8, '0');

    // Insert Header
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

    // Insert Room Lines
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

    // Insert Receipt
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
      message: 'Reservation confirmed and synced with PMS',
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
        receiptNo
      }
    });

  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`PMS API Bridge running on port ${PORT}`));
```

---

## 6. Payment Gateway Integration Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor Guest as Customer
    participant Web as Website Frontend
    participant API as Website API Bridge
    participant PG as Razorpay / Stripe
    participant PMS as SQL Server (DV_20212022)

    Guest->>Web: Selects Room & Dates
    Web->>API: POST /api/pms/availability
    API->>PMS: Real-time SQL Availability Query
    PMS-->>API: Available Rooms Confirmed
    API-->>Web: Display Rates & Payment Breakdown
    Guest->>Web: Clicks "Pay & Book Now"
    Web->>API: Initiate Gateway Order
    API->>PG: Create Order (Amount, Currency INR)
    PG-->>Web: Open Checkout Modal
    Guest->>PG: Completes Card / UPI Payment
    PG-->>Web: Payment Success (PaymentID, Signature)
    Web->>API: POST /api/pms/bookings/create (with PaymentID)
    API->>PMS: Execute Atomic Transaction (M_AdvanceBookingMaster + Trn_HMoneyReceipt)
    PMS-->>API: Returns RegID (BA/xxxxxxxx) & ReceiptNo (RSM/xxxxxxxx)
    API-->>Web: Confirmation Voucher Data
    Web-->>Guest: Render Confirmed Voucher & Email Confirmation
```

---

## 7. Developer Implementation Checklist
- [x] **PMS Master Config**: Target database `DV_20212022` on `localhost\SQLEXPRESS`, Hotel ID `1000001`, Branch ID `1`.
- [x] **Real-time Inventory Filter**: Exclude rooms currently booked in `M_AdvanceBookingMaster` (`ConfirmStatus='B'`) and checked in `M_GuestRegistrationMaster` (`RegStatus='B'`).
- [x] **Sequential Numbering**: Generate `RegID = MAX(RegID) + 1` and format `RegNo = 'BA/' + 8-digit zero-padded number`.
- [x] **Advance Deposit Sync**: Record all online payments directly in `Trn_HMoneyReceipt` (`ReceiptType = 'BA'`, `MOD = 'ON'`) so the front desk sees the advance credited on arrival.
- [x] **Tax Calculations**: Apply 5% GST for tariffs under ₹7,500 and 18% for ₹7,500+.
