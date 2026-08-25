export interface StaySearchParams {
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
  roomsRequired: number;
  planId?: number;
}

export interface AvailableCategoryResponse {
  roomTypeId: number;
  categoryName: string;
  shortCode: string;
  totalRooms: number;
  availableRooms: number;
  isAvailable: boolean;
  nightlyBaseRate: number;
  extraBedCharge: number;
  nights: number;
  totalBaseRate: number;
  gstPercent: number;
  gstAmount: number;
  totalAmount: number;
}

export interface GuestInfo {
  title: string;
  name: string;
  gender: string;
  email: string;
  mobile: string;
  address: string;
  cityId?: number;
  stateId?: number;
  countryId?: number;
  pinCode?: string;
}

export interface BookingPayload {
  websiteBookingId: string;
  guest: GuestInfo;
  stay: {
    checkInDate: string;
    checkInTime?: string;
    checkOutDate: string;
    checkOutTime?: string;
    nights: number;
    planId: number;
    totalPax: number;
    specialInstructions?: string;
  };
  rooms: {
    roomTypeId: number;
    roomTypeName: string;
    pax: number;
    extraBeds: number;
    nightlyRate: number;
    gstPercentage: number;
    lineTotal: number;
  }[];
  payment: {
    gateway: string;
    transactionId: string;
    orderId?: string;
    amountPaid: number;
    totalBookingAmount: number;
    mode: string;
  };
}

export interface PMSBookingConfirmation {
  regId: number;
  regNo: string;
  websiteBookingId: string;
  hotelId: number;
  guestName: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  receiptNo?: string;
  confirmStatus?: string;
}
