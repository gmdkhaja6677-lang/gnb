import { Booking, SmsNotification } from '../types';

type SmsListener = (sms: SmsNotification) => void;
const listeners: Set<SmsListener> = new Set();

export function subscribeToSmsNotifications(listener: SmsListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function formatTravelDateForSms(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Generates the standard DLT-compliant SMS format for GNB Unique Travels
 */
export function generateBookingSmsContent(booking: Booking): string {
  const berths = booking.passengers.map((p) => p.seatNumber).join(', ');
  const passengerNames = booking.passengers.map((p) => p.fullName || 'Passenger').join(', ');
  const formattedDate = formatTravelDateForSms(booking.travelDate);

  return `GNB TRAVELS: Booking CONFIRMED! PNR: ${booking.pnr}. Bus: ${booking.busNumber} (${booking.busName}). Route: ${booking.fromCity} ➔ ${booking.toCity} on ${formattedDate}. Boarding: ${booking.selectedPickup.name} at ${booking.selectedPickup.time}. Drop: ${booking.selectedDrop.name}. Berths: ${berths} (${passengerNames}). Fare: Rs.${booking.totalFare}. Driver/Helpline: +91 9441226951. View e-ticket: https://www.gnbbus.in. Have a safe journey!`;
}

/**
 * Mock function that triggers an SMS notification simulation when a booking is confirmed.
 * Simulates telecom network transmission delay and delivers the payload with PNR and travel details.
 */
export async function triggerBookingSmsNotification(
  booking: Booking,
  delayMs: number = 800
): Promise<SmsNotification> {
  const smsText = generateBookingSmsContent(booking);
  const now = new Date();
  const timeFormatted = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  const smsPayload: SmsNotification = {
    id: `sms-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    pnr: booking.pnr,
    senderHeader: 'VM-GNBBUS',
    recipientPhone: booking.primaryContact.phone || '+91 9441226951',
    recipientName: booking.primaryContact.fullName || booking.passengers[0]?.fullName || 'Passenger',
    message: smsText,
    sentAt: `${timeFormatted}, Today`,
    status: 'DELIVERED',
  };

  // Simulate network delivery delay
  return new Promise((resolve) => {
    setTimeout(() => {
      // Log formatted operator gateway simulation
      console.log(
        `%c[SMS GATEWAY SIMULATION] %cDelivered to ${smsPayload.recipientPhone} via ${smsPayload.senderHeader}\n\n${smsPayload.message}`,
        'color: #06b6d4; font-weight: bold;',
        'color: #10b981; font-weight: normal;'
      );

      // Notify all active UI listeners
      listeners.forEach((listener) => {
        try {
          listener(smsPayload);
        } catch (err) {
          console.error('Error in SMS listener', err);
        }
      });

      resolve(smsPayload);
    }, delayMs);
  });
}
