import { BusTrip, RouteStop, Seat } from '../types';

export const CANCELLATION_REFUND_POLICY = {
  rule: 'Cancellation is accepted up to 1 hour prior to scheduled bus departure with 100% full refund.',
  cutoffHours: 1,
  refundPercentage: 100,
  settlementCycle: 'Refund amount is credited within 24 hours to the original payment source (UPI/Bank/Card).',
  lateCancellationRule: 'Cancellations within 1 hour of departure or post-departure are strictly non-refundable and not accepted.',
  supportPhone: '9441226951',
};

export interface CancellationEligibility {
  canCancel: boolean;
  refundPercentage: number;
  refundAmount: number;
  reason: string;
  hoursRemaining: number;
  departureDateTime: Date;
  isPast: boolean;
  statusBadge: string;
}

export function evaluateCancellationEligibility(
  travelDateStr: string,
  pickupTimeStr?: string,
  totalFare: number = 1200
): CancellationEligibility {
  const now = new Date();
  let hours = 22;
  let minutes = 0;

  if (pickupTimeStr) {
    const cleanTime = pickupTimeStr.split(' ')[0];
    const match = cleanTime.match(/^(\d{1,2}):(\d{2})/);
    if (match) {
      hours = parseInt(match[1], 10);
      minutes = parseInt(match[2], 10);
      if (pickupTimeStr.toLowerCase().includes('pm') && hours < 12) {
        hours += 12;
      } else if (pickupTimeStr.toLowerCase().includes('am') && hours === 12) {
        hours = 0;
      }
    }
  }

  let departureDateTime = new Date();
  try {
    const parts = travelDateStr.split('-');
    if (parts.length === 3) {
      departureDateTime = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), hours, minutes, 0);
    } else {
      const parsed = new Date(travelDateStr);
      if (!isNaN(parsed.getTime())) {
        parsed.setHours(hours, minutes, 0, 0);
        departureDateTime = parsed;
      }
    }
  } catch {
    departureDateTime = new Date(Date.now() + 24 * 60 * 60 * 1000);
  }

  const diffMs = departureDateTime.getTime() - now.getTime();
  const hoursRemaining = diffMs / (1000 * 60 * 60);

  if (diffMs <= 0) {
    return {
      canCancel: false,
      refundPercentage: 0,
      refundAmount: 0,
      reason: 'Bus has already departed. Cancellation is not permitted.',
      hoursRemaining: 0,
      departureDateTime,
      isPast: true,
      statusBadge: 'Departed (Non-Cancellable)',
    };
  }

  if (hoursRemaining >= 1.0) {
    const formattedHours = hoursRemaining >= 24 
      ? `${Math.floor(hoursRemaining / 24)}d ${Math.floor(hoursRemaining % 24)}h` 
      : `${Math.floor(hoursRemaining)}h ${Math.floor((hoursRemaining % 1) * 60)}m`;
    return {
      canCancel: true,
      refundPercentage: 100,
      refundAmount: totalFare,
      reason: `Cancellation is eligible (${formattedHours} remaining before departure). 100% full refund of ₹${totalFare.toLocaleString('en-IN')} will be credited within a 24-hour cycle.`,
      hoursRemaining,
      departureDateTime,
      isPast: false,
      statusBadge: 'Eligible for 100% Refund',
    };
  } else {
    const minsLeft = Math.max(0, Math.floor(hoursRemaining * 60));
    return {
      canCancel: false,
      refundPercentage: 0,
      refundAmount: 0,
      reason: `Cancellation closed (${minsLeft} mins left to departure). As per GNB policy, cancellations are accepted strictly up to 1 hour before departure.`,
      hoursRemaining,
      departureDateTime,
      isPast: false,
      statusBadge: 'Within 1 Hour (Non-Cancellable)',
    };
  }
}

export const TRAVEL_AGENCY_INFO = {
  name: 'GNB Unique Travels',
  tagline: 'Raichur ⇄ Bangalore Premium 2+1 AC Sleeper Express',
  officeAddress: 'GNB Unique Travels, Near Ambedkar Circle, Station Road, Raichur - 584101, Karnataka',
  contactNumber: '9441226951',
  whatsappNumber: '919441226951',
  email: 'bookings@gnbuniquetravels.com',
  emergencyHelpline: '+91 9441226951',
  operatingHours: '6:00 AM - 11:30 PM (Daily)',
  dailyBusesCount: 2,
  standardSeatPrice: 1200,
};

// Route Stops for Raichur -> Bangalore (as per exact operator schedules and boarding points)
export const RAICHUR_TO_BLR_STOPS: { pickups: RouteStop[]; drops: RouteStop[] } = {
  pickups: [
    {
      id: 'rc-main-hub',
      name: 'Raichur',
      city: 'raichur',
      time: '22:00',
      landmark: 'Private Bus Stand Hub Plot no 11-12 Walcut Ground Behind Reliance Smart Near SRI Basavashwar Cricle,Behind Tiffinist Hotel',
      isPickup: true,
      isDrop: false,
      contactPerson: 'Raichur Hub Incharge',
      phone: '9441226951',
    },
    {
      id: 'rc-navodaya',
      name: 'Navodaya Medical College Raichur',
      city: 'raichur',
      time: '22:15',
      landmark: 'navodaya medical college, Mantralaya road',
      isPickup: true,
      isDrop: false,
      contactPerson: 'Mantralaya Road Desk',
      phone: '9441226951',
    },
    {
      id: 'mantralayam-circle',
      name: 'Mantralayam Circle',
      city: 'mantralayam',
      time: '23:00',
      landmark: 'Main Highway Circle / Raghavendra Swamy Temple Entry Arch',
      isPickup: true,
      isDrop: false,
      contactPerson: 'Mantralayam Coordinator',
      phone: '9441226951',
    },
    {
      id: 'yemmiganur-bypass',
      name: 'Yemmiganur Bypass',
      city: 'yemmiganur',
      time: '23:45',
      landmark: 'Someshwara Circle Highway Bypass Point',
      isPickup: true,
      isDrop: false,
      contactPerson: 'Yemmiganur Agent',
      phone: '9441226951',
    },
    {
      id: 'adoni-circle',
      name: 'Adoni Junction',
      city: 'adoni',
      time: '00:30',
      landmark: 'Head Post Office & Railway Station Road Jn',
      isPickup: true,
      isDrop: false,
      contactPerson: 'Adoni Booking Point',
      phone: '9441226951',
    },
  ],
  drops: [
    {
      id: 'blr-bial-toll',
      name: 'BIAL Airport toll',
      city: 'bangalore',
      time: '04:45',
      landmark: 'Airport toll',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-chikkajala',
      name: 'Chikkajala Bus Stop',
      city: 'bangalore',
      time: '04:48',
      landmark: 'Chikkajala Bus Stop',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-yelahanka-ccd',
      name: 'YELAHANKA COFFEE DAY',
      city: 'bangalore',
      time: '05:00',
      landmark: 'Yelahanka Coffee Day',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-gkvk',
      name: 'G K V K Main Gate',
      city: 'bangalore',
      time: '05:02',
      landmark: 'GKVK Main Gate, Bellary Road',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-byatarayanapura',
      name: 'Byatarayanapura THE BIG MARKET',
      city: 'bangalore',
      time: '05:05',
      landmark: 'Byatarayanapura THE BIG MARKET',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-kodigenahalli',
      name: 'Kodigenahalli Gate',
      city: 'bangalore',
      time: '05:10',
      landmark: 'Bus Stand',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-hebbal-esteem',
      name: 'Hebbal Esteem Mall',
      city: 'bangalore',
      time: '05:15',
      landmark: 'Near Esteem Mall',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-hebbal-police',
      name: 'Hebbal Police Station',
      city: 'bangalore',
      time: '05:20',
      landmark: 'Opp Police Station, BMTC bus stop',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-cbi',
      name: 'CBI Bus Stand',
      city: 'bangalore',
      time: '05:30',
      landmark: 'CBI Bus Stand',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-mekhri-circle',
      name: 'Mekhri Circle Airforce Gate',
      city: 'bangalore',
      time: '05:35',
      landmark: 'Mekhri circle, near airforce gate, Mekhri circle',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-majestic-anand-rao',
      name: 'Majestic Anand Rao CircleArc',
      city: 'bangalore',
      time: '05:45',
      landmark: 'Greenline Travels, Hotel Suprabatha Building Next to Rajmahal Hotel Anandrao Circle ,next to Raj mahal hotel',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-corporation-circle',
      name: 'Corporation Circle',
      city: 'bangalore',
      time: '05:50',
      landmark: 'Vinayaka School Ground Bus Stand',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-lalbagh-gate2',
      name: 'Lalbagh gate NO 2',
      city: 'bangalore',
      time: '05:55',
      landmark: 'Lalbagh gate NO 2',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-shantinagar',
      name: 'Shanti Nagar',
      city: 'bangalore',
      time: '06:00',
      landmark: 'After The Signal ,Near BMTC Bus Stand Shanti Nagar',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-lalbagh-main',
      name: 'Lal Bagh Main Gate',
      city: 'bangalore',
      time: '06:05',
      landmark: 'Lalbagh west Gate',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-southend',
      name: 'Southend Circle',
      city: 'bangalore',
      time: '06:10',
      landmark: 'south end circle',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-jayadeva',
      name: 'Jayadeva Hospital',
      city: 'bangalore',
      time: '06:15',
      landmark: 'Jayadeva Hospital',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-btm-a2b',
      name: 'BTM A 2 B',
      city: 'bangalore',
      time: '06:20',
      landmark: 'A 2 B Restaurant',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-silkboard',
      name: 'Slik Board Metro Station',
      city: 'bangalore',
      time: '06:25',
      landmark: 'Slik board bus stand towards BTM',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-bommanahalli',
      name: 'Bommanahalli',
      city: 'bangalore',
      time: '06:30',
      landmark: 'near Shell petrol bunk, near bosch',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-ecity',
      name: 'Electronic City',
      city: 'bangalore',
      time: '06:40',
      landmark: 'Electronic City BMTC Bus STOP Towards Hosa Road',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-hebbagodi',
      name: 'Hebbagodi',
      city: 'bangalore',
      time: '06:45',
      landmark: 'Bus Stop Opp Hebbagodi Police Station',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'blr-chandapura',
      name: 'Chandapura',
      city: 'bangalore',
      time: '06:55',
      landmark: 'A to B Hotel',
      isPickup: false,
      isDrop: true,
    },
  ],
};

// Route Stops for Bangalore -> Raichur
export const BLR_TO_RAICHUR_STOPS: { pickups: RouteStop[]; drops: RouteStop[] } = {
  pickups: [
    {
      id: 'blr-chandapura-pick',
      name: 'Chandapura',
      city: 'bangalore',
      time: '19:45',
      landmark: 'A to B Hotel Chandapura',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-hebbagodi-pick',
      name: 'Hebbagodi',
      city: 'bangalore',
      time: '20:00',
      landmark: 'Bus Stop Opp Hebbagodi Police Station',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-ecity-pick',
      name: 'Electronic City',
      city: 'bangalore',
      time: '20:15',
      landmark: 'Electronic City BMTC Bus Stop Towards Hosa Road',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-bommanahalli-pick',
      name: 'Bommanahalli',
      city: 'bangalore',
      time: '20:30',
      landmark: 'Near Shell Petrol Bunk, near Bosch',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-silkboard-pick',
      name: 'Slik Board Metro Station',
      city: 'bangalore',
      time: '20:40',
      landmark: 'Silk Board Bus Stand towards BTM',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-btm-pick',
      name: 'BTM A 2 B',
      city: 'bangalore',
      time: '20:50',
      landmark: 'A 2 B Restaurant, BTM Layout',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-jayadeva-pick',
      name: 'Jayadeva Hospital',
      city: 'bangalore',
      time: '21:00',
      landmark: 'Jayadeva Hospital Bus Stand',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-southend-pick',
      name: 'Southend Circle',
      city: 'bangalore',
      time: '21:10',
      landmark: 'South End Circle Metro',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-shantinagar-pick',
      name: 'Shanti Nagar',
      city: 'bangalore',
      time: '21:20',
      landmark: 'Near BMTC Bus Stand Shanti Nagar',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-corporation-pick',
      name: 'Corporation Circle',
      city: 'bangalore',
      time: '21:30',
      landmark: 'Vinayaka School Ground Bus Stand',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-majestic-pick',
      name: 'Majestic Anand Rao CircleArc',
      city: 'bangalore',
      time: '21:45',
      landmark: 'Greenline Travels, Hotel Suprabatha Building Next to Rajmahal Hotel Anandrao Circle',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-mekhri-pick',
      name: 'Mekhri Circle Airforce Gate',
      city: 'bangalore',
      time: '22:00',
      landmark: 'Mekhri Circle, Near Airforce Gate',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-cbi-pick',
      name: 'CBI Bus Stand',
      city: 'bangalore',
      time: '22:05',
      landmark: 'CBI Bus Stand Bellary Road',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-hebbal-police-pick',
      name: 'Hebbal Police Station',
      city: 'bangalore',
      time: '22:15',
      landmark: 'Opp Police Station, BMTC Bus Stop',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-esteem-pick',
      name: 'Hebbal Esteem Mall',
      city: 'bangalore',
      time: '22:20',
      landmark: 'Near Esteem Mall Service Road',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-kodigenahalli-pick',
      name: 'Kodigenahalli Gate',
      city: 'bangalore',
      time: '22:25',
      landmark: 'Bus Stand Bellary Road',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-byatarayanapura-pick',
      name: 'Byatarayanapura THE BIG MARKET',
      city: 'bangalore',
      time: '22:30',
      landmark: 'Byatarayanapura THE BIG MARKET',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-yelahanka-pick',
      name: 'YELAHANKA COFFEE DAY',
      city: 'bangalore',
      time: '22:40',
      landmark: 'Yelahanka Coffee Day',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
    {
      id: 'blr-bial-toll-pick',
      name: 'BIAL Airport toll',
      city: 'bangalore',
      time: '22:55',
      landmark: 'Airport Toll Gate / Chikkajala',
      isPickup: true,
      isDrop: false,
      phone: '9441226951',
    },
  ],
  drops: [
    {
      id: 'adoni-drop',
      name: 'Adoni Junction',
      city: 'adoni',
      time: '04:15',
      landmark: 'Head Post Office & Railway Station Road Jn',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'yemmiganur-drop',
      name: 'Yemmiganur Bypass',
      city: 'yemmiganur',
      time: '05:00',
      landmark: 'Someshwara Circle Highway Bypass Point',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'mantralayam-drop',
      name: 'Mantralayam Circle',
      city: 'mantralayam',
      time: '05:45',
      landmark: 'Main Highway Circle / Temple Arch',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'rc-navodaya-drop',
      name: 'Navodaya Medical College Raichur',
      city: 'raichur',
      time: '06:30',
      landmark: 'Navodaya Medical College, Mantralaya Road',
      isPickup: false,
      isDrop: true,
    },
    {
      id: 'raichur-drop',
      name: 'Raichur Private Bus Stand Hub',
      city: 'raichur',
      time: '06:45',
      landmark: 'Plot no 11-12 Walcut Ground Behind Reliance Smart Near SRI Basavashwar Cricle,Behind Tiffinist Hotel',
      isPickup: false,
      isDrop: true,
    },
  ],
};

// Generates 36 Berths for 2+1 AC Sleeper (18 Lower + 18 Upper)
export function generateInitialSeats(busId: string, date: string): Seat[] {
  // Pre-seed some booked seats based on date/busId for realistic RedBus experience
  const isWeekend = new Date(date).getDay() === 0 || new Date(date).getDay() === 6;
  const bookedSampleSet = new Set<string>();
  
  if (busId.includes('01')) {
    bookedSampleSet.add('L1');
    bookedSampleSet.add('L2');
    bookedSampleSet.add('L3');
    bookedSampleSet.add('L8');
    bookedSampleSet.add('L9');
    bookedSampleSet.add('U2');
    bookedSampleSet.add('U3');
    bookedSampleSet.add('U8');
    bookedSampleSet.add('U9');
    if (isWeekend) {
      bookedSampleSet.add('L11');
      bookedSampleSet.add('L12');
      bookedSampleSet.add('U11');
    }
  } else {
    bookedSampleSet.add('L2');
    bookedSampleSet.add('L3');
    bookedSampleSet.add('L5');
    bookedSampleSet.add('L6');
    bookedSampleSet.add('U5');
    bookedSampleSet.add('U6');
    bookedSampleSet.add('U14');
    bookedSampleSet.add('U15');
  }

  const femaleReservedSet = new Set(['L8', 'U8', 'L14', 'U5']);

  const seats: Seat[] = [];
  const rows = 6;

  // LOWER DECK (18 berths: 6 single left + 12 double right)
  let lowerCounter = 1;
  for (let r = 1; r <= rows; r++) {
    // Left single berth
    const sId = `L${lowerCounter}`;
    const isBooked = bookedSampleSet.has(sId);
    const isFemale = femaleReservedSet.has(sId);
    seats.push({
      id: sId,
      number: sId,
      deck: 'lower',
      row: r,
      col: 1,
      position: 'single_left',
      price: 1200,
      status: isBooked ? (isFemale ? 'booked_female' : 'booked_male') : 'available',
      genderReserved: isFemale ? 'female' : 'none',
    });
    lowerCounter++;

    // Right double berth (Aisle)
    const aisleId = `L${lowerCounter}`;
    const isAisleBooked = bookedSampleSet.has(aisleId);
    const isAisleFemale = femaleReservedSet.has(aisleId);
    seats.push({
      id: aisleId,
      number: aisleId,
      deck: 'lower',
      row: r,
      col: 2,
      position: 'double_right_aisle',
      price: 1200,
      status: isAisleBooked ? (isAisleFemale ? 'booked_female' : 'booked_male') : 'available',
      genderReserved: isAisleFemale ? 'female' : 'none',
    });
    lowerCounter++;

    // Right double berth (Window)
    const winId = `L${lowerCounter}`;
    const isWinBooked = bookedSampleSet.has(winId);
    const isWinFemale = femaleReservedSet.has(winId);
    seats.push({
      id: winId,
      number: winId,
      deck: 'lower',
      row: r,
      col: 3,
      position: 'double_right_window',
      price: 1200,
      status: isWinBooked ? (isWinFemale ? 'booked_female' : 'booked_male') : 'available',
      genderReserved: isWinFemale ? 'female' : 'none',
    });
    lowerCounter++;
  }

  // UPPER DECK (18 berths: 6 single left + 12 double right)
  let upperCounter = 1;
  for (let r = 1; r <= rows; r++) {
    // Left single berth
    const sId = `U${upperCounter}`;
    const isBooked = bookedSampleSet.has(sId);
    const isFemale = femaleReservedSet.has(sId);
    seats.push({
      id: sId,
      number: sId,
      deck: 'upper',
      row: r,
      col: 1,
      position: 'single_left',
      price: 1200,
      status: isBooked ? (isFemale ? 'booked_female' : 'booked_male') : 'available',
      genderReserved: isFemale ? 'female' : 'none',
    });
    upperCounter++;

    // Right double berth (Aisle)
    const aisleId = `U${upperCounter}`;
    const isAisleBooked = bookedSampleSet.has(aisleId);
    const isAisleFemale = femaleReservedSet.has(aisleId);
    seats.push({
      id: aisleId,
      number: aisleId,
      deck: 'upper',
      row: r,
      col: 2,
      position: 'double_right_aisle',
      price: 1200,
      status: isAisleBooked ? (isAisleFemale ? 'booked_female' : 'booked_male') : 'available',
      genderReserved: isAisleFemale ? 'female' : 'none',
    });
    upperCounter++;

    // Right double berth (Window)
    const winId = `U${upperCounter}`;
    const isWinBooked = bookedSampleSet.has(winId);
    const isWinFemale = femaleReservedSet.has(winId);
    seats.push({
      id: winId,
      number: winId,
      deck: 'upper',
      row: r,
      col: 3,
      position: 'double_right_window',
      price: 1200,
      status: isWinBooked ? (isWinFemale ? 'booked_female' : 'booked_male') : 'available',
      genderReserved: isWinFemale ? 'female' : 'none',
    });
    upperCounter++;
  }

  return seats;
}

export const BUS_TRIPS: BusTrip[] = [
  {
    id: 'GNB-01-RC-BLR',
    busNumber: 'KA-36-F-9451',
    busName: 'GNB Unique Super Express (Bus 1)',
    busType: 'BharatBenz AC 2+1 Sleeper (36 Berths)',
    fromCity: 'raichur',
    toCity: 'bangalore',
    fromCityName: 'Raichur',
    toCityName: 'Bangalore (Bengaluru)',
    departureTime: '10:00 PM (22:00)',
    arrivalTime: '06:55 AM (04:45 Airport Toll)',
    duration: '8h 55m',
    fare: 1200,
    rating: 4.8,
    totalSeats: 36,
    availableSeatsCount: 22,
    pickupStops: RAICHUR_TO_BLR_STOPS.pickups,
    dropStops: RAICHUR_TO_BLR_STOPS.drops,
    features: [
      'AC 2+1 Luxury Sleeper',
      'High-Speed USB/Type-C Charging',
      'Clean Fleece Blanket & Pillow',
      'Live GPS Tracking',
      'Emergency SOS Button',
      'Personal LED Reading Light',
      'Mineral Water Bottle',
    ],
  },
  {
    id: 'GNB-02-BLR-RC',
    busNumber: 'KA-36-F-9452',
    busName: 'GNB Unique Super Express (Bus 2)',
    busType: 'BharatBenz AC 2+1 Sleeper (36 Berths)',
    fromCity: 'bangalore',
    toCity: 'raichur',
    fromCityName: 'Bangalore (Bengaluru)',
    toCityName: 'Raichur',
    departureTime: '08:15 PM (20:15 Electronic City)',
    arrivalTime: '06:45 AM (Raichur Hub)',
    duration: '10h 30m',
    fare: 1200,
    rating: 4.9,
    totalSeats: 36,
    availableSeatsCount: 25,
    pickupStops: BLR_TO_RAICHUR_STOPS.pickups,
    dropStops: BLR_TO_RAICHUR_STOPS.drops,
    features: [
      'AC 2+1 Luxury Sleeper',
      'High-Speed USB/Type-C Charging',
      'Clean Fleece Blanket & Pillow',
      'Live GPS Tracking',
      'Emergency SOS Button',
      'Personal LED Reading Light',
      'Mineral Water Bottle',
    ],
  },
];

export const CITY_OPTIONS = [
  { id: 'raichur', label: 'Raichur', state: 'Karnataka', hubName: 'Raichur Private Bus Stand Hub' },
  { id: 'mantralayam', label: 'Mantralayam', state: 'Andhra Pradesh', hubName: 'Mantralayam Circle' },
  { id: 'yemmiganur', label: 'Yemmiganur', state: 'Andhra Pradesh', hubName: 'Yemmiganur Bypass' },
  { id: 'adoni', label: 'Adoni', state: 'Andhra Pradesh', hubName: 'Adoni Junction' },
  { id: 'bangalore', label: 'Bangalore (Bengaluru)', state: 'Karnataka', hubName: 'Bangalore Hubs (Majestic, Hebbal, E-City)' },
];

export const FREQUENT_QUESTIONS = [
  {
    q: 'What is the fare and bus departure time from Raichur?',
    a: 'Fare is ₹1,200 per berth. Raichur bus departs at 22:00 (10:00 PM) from Private Bus Stand Hub (Walcut Ground Behind Reliance Smart) and 22:15 from Navodaya Medical College, reaching BIAL Airport toll by 04:45 AM and Electronic City / Chandapura by 06:40–06:55 AM.',
  },
  {
    q: 'What are the exact pickup points in Bangalore?',
    a: 'Bangalore pickups start from Chandapura (19:45), Hebbagodi (20:00), Electronic City (20:15), Bommanahalli (20:30), Silk Board (20:40), BTM A2B (20:50), Jayadeva (21:00), Southend Circle (21:10), Shanti Nagar (21:20), Corporation Circle (21:30), Majestic Anand Rao Circle (21:45), Mekhri Circle (22:00), Hebbal Esteem Mall (22:20), Yelahanka Coffee Day (22:40), and BIAL Airport Toll (22:55).',
  },
  {
    q: 'What are the intermediate stops on the route?',
    a: 'The bus travels via Mantralayam Circle (23:00 / 05:45), Yemmiganur Bypass (23:45 / 05:00), and Adoni Junction (00:30 / 04:15).',
  },
  {
    q: 'What is the ticket cancellation and refund policy?',
    a: 'Tickets cancelled before 1 hour of scheduled departure are accepted with 100% full refund (0% cancellation fee). The full refund amount is credited within a 24-hour cycle to the original payment source (UPI/Bank/Card). Cancellations requested within 1 hour of departure or post-departure are strictly non-refundable and not accepted.',
  },
  {
    q: 'How do I contact the GNB Head Office in Raichur?',
    a: 'You can directly call or WhatsApp our Raichur booking helpline at +91 9441226951.',
  },
];
