export type CityId = 'raichur' | 'mantralayam' | 'yemmiganur' | 'adoni' | 'bangalore';

export interface RouteStop {
  id: string;
  name: string;
  city: CityId;
  time: string;
  landmark: string;
  isPickup: boolean;
  isDrop: boolean;
  contactPerson?: string;
  phone?: string;
}

export type DeckType = 'lower' | 'upper';
export type BerthPosition = 'single_left' | 'double_right_window' | 'double_right_aisle';
export type SeatStatus = 'available' | 'booked_male' | 'booked_female' | 'selected' | 'blocked';

export interface Seat {
  id: string; // e.g. L1, L2, U1, U2
  number: string;
  deck: DeckType;
  row: number; // 1 to 6
  col: number; // 1 (left), 2 (right aisle), 3 (right window)
  position: BerthPosition;
  price: number;
  status: SeatStatus;
  genderReserved?: 'male' | 'female' | 'none';
}

export interface BusTrip {
  id: string;
  busNumber: string;
  busName: string;
  busType: string; // '2+1 AC Luxury Sleeper (36 Berths)'
  fromCity: CityId;
  toCity: CityId;
  fromCityName: string;
  toCityName: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  fare: number;
  rating: number;
  totalSeats: number;
  availableSeatsCount: number;
  pickupStops: RouteStop[];
  dropStops: RouteStop[];
  features: string[];
}

export interface PassengerInfo {
  seatId: string;
  seatNumber: string;
  fullName: string;
  age: string;
  gender: 'male' | 'female';
}

export interface Booking {
  id: string;
  pnr: string;
  tripId: string;
  busName: string;
  busNumber: string;
  fromCity: string;
  toCity: string;
  travelDate: string;
  departureTime: string;
  arrivalTime: string;
  selectedPickup: RouteStop;
  selectedDrop: RouteStop;
  passengers: PassengerInfo[];
  primaryContact: {
    fullName: string;
    phone: string;
    email: string;
  };
  baseFare: number;
  discount: number;
  tax: number;
  totalFare: number;
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'wallet';
  paymentId: string;
  status: 'CONFIRMED' | 'CANCELLED';
  bookedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  suggestions?: string[];
}

export interface SmsNotification {
  id: string;
  pnr: string;
  senderHeader: string; // e.g. 'VM-GNBBUS' / 'VK-GNBTRAVELS'
  recipientPhone: string;
  recipientName: string;
  message: string;
  sentAt: string;
  status: 'DELIVERED' | 'SENT';
}
