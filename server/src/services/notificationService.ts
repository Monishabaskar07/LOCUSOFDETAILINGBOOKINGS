import axios from 'axios';
import { ENV } from '../config/env.js';
import { IAppointment } from '../types/index.js';

const SERVICE_LABELS: Record<NonNullable<IAppointment['serviceCategory']>, string> = {
  detailing: 'Detailing',
  ceramic_coating: 'Ceramic Coating',
  graphene_coating: 'Graphene Coating',
  ppf_film: 'PPF',
  sun_film: 'Sun Film',
};

const DETAILING_PACKAGE_LABELS: Record<NonNullable<IAppointment['detailingPackage']>, string> = {
  express_detail: 'SIGNATURE CLEAN - INT AND EXT',
  decontamination: 'CERAMIC WASH',
  full_detail: 'DEEP CLEANING - INT + EXT',
};

export function formatNotificationMessage(appointment: IAppointment): string {
  const vehicle = appointment.carModelMake || [appointment.carBrand, appointment.carModel].filter(Boolean).join(' ');
  const serviceName = appointment.serviceCategory
    ? SERVICE_LABELS[appointment.serviceCategory]
    : 'Detailing';
  return [
    'NEW BOOKING REQUEST - LOCUS OF DETAILING',
    '',
    `Booking ID: ${appointment.bookingId}`,
    '',
    `Customer Name: ${appointment.customerName}`,
    '',
    `Mobile Number: ${appointment.mobileNumber}`,
    '',
    ...(appointment.email ? [`Email: ${appointment.email}`, ''] : []),
    `Service: ${serviceName}${appointment.detailingPackage ? ` - ${DETAILING_PACKAGE_LABELS[appointment.detailingPackage]}` : ''}`,
    ...(appointment.carType ? [`Car Type: ${appointment.carType}`] : []),
    `Vehicle: ${vehicle}`,
    ...(appointment.vehicleRegistrationNumber ? [`Registration Number: ${appointment.vehicleRegistrationNumber}`] : []),
    ...(appointment.location ? [`Location: ${appointment.location}`] : []),
    ...(appointment.address ? [`Address: ${appointment.address}`] : []),
    '',
    `Appointment Date: ${appointment.appointmentDate}`,
    '',
    `Appointment Time: ${appointment.appointmentTime}`,
    ...(appointment.additionalMessage ? ['', `Additional Message: ${appointment.additionalMessage}`] : []),
    'Payment Method: Pay at Business.',
  ].join('\n');
}

/**
 * Send WhatsApp notification via WhatsApp Business Cloud API
 */
async function sendWhatsAppNotification(appointment: IAppointment, messageText: string): Promise<boolean> {
  if (!ENV.WHATSAPP_PHONE_NUMBER_ID || !ENV.WHATSAPP_ACCESS_TOKEN) {
    console.log('[Notification][WhatsApp] WhatsApp Cloud API credentials not configured. Skipping WhatsApp delivery.');
    return false;
  }

  const url = `https://graph.facebook.com/v21.0/${ENV.WHATSAPP_PHONE_NUMBER_ID}/messages`;
  const recipient = ENV.WHATSAPP_BUSINESS_RECIPIENT_PHONE.replace(/[^0-9]/g, '');

  try {
    console.log(`[Notification][WhatsApp] Dispatching notification for ${appointment.bookingId} to ${recipient}...`);
    const payload = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: recipient,
      type: 'text',
      text: {
        preview_url: false,
        body: messageText,
      },
    };

    const response = await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${ENV.WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });

    console.log(`[Notification][WhatsApp] Sent successfully. WhatsApp Msg ID: ${response.data?.messages?.[0]?.id}`);
    return true;
  } catch (err: any) {
    const errorDetails = err.response?.data?.error?.message || err.message;
    console.error(`[Notification][WhatsApp] Delivery failed for ${appointment.bookingId}:`, errorDetails);
    return false;
  }
}

/**
 * Send SMS notification via Twilio or MSG91
 */
async function sendSmsNotification(appointment: IAppointment, messageText: string): Promise<boolean> {
  const provider = ENV.SMS_PROVIDER;
  const recipient = ENV.BUSINESS_PHONE;

  if (provider === 'twilio') {
    if (!ENV.TWILIO_ACCOUNT_SID || !ENV.TWILIO_AUTH_TOKEN || !ENV.TWILIO_FROM_PHONE) {
      console.log('[Notification][SMS] Twilio credentials not configured. Skipping SMS.');
      return false;
    }

    try {
      console.log(`[Notification][SMS] Dispatching Twilio SMS for ${appointment.bookingId}...`);
      const auth = Buffer.from(`${ENV.TWILIO_ACCOUNT_SID}:${ENV.TWILIO_AUTH_TOKEN}`).toString('base64');
      const params = new URLSearchParams();
      params.append('From', ENV.TWILIO_FROM_PHONE);
      params.append('To', recipient);
      params.append('Body', messageText);

      const url = `https://api.twilio.com/2010-04-01/Accounts/${ENV.TWILIO_ACCOUNT_SID}/Messages.json`;
      const response = await axios.post(url, params.toString(), {
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        timeout: 10000,
      });

      console.log(`[Notification][SMS] Twilio message SID: ${response.data?.sid}`);
      return true;
    } catch (err: any) {
      console.error(`[Notification][SMS] Twilio delivery failed for ${appointment.bookingId}:`, err.response?.data || err.message);
      return false;
    }
  } else if (provider === 'msg91') {
    if (!ENV.MSG91_AUTH_KEY || !ENV.MSG91_TEMPLATE_ID) {
      console.log('[Notification][SMS] MSG91 credentials not configured. Skipping SMS.');
      return false;
    }

    try {
      console.log(`[Notification][SMS] Dispatching MSG91 SMS for ${appointment.bookingId}...`);
      const response = await axios.post(
        'https://control.msg91.com/api/v5/flow/',
        {
          template_id: ENV.MSG91_TEMPLATE_ID,
          short_url: '0',
          recipients: [
            {
              mobiles: recipient.replace(/[^0-9]/g, ''),
              booking_id: appointment.bookingId,
              customer_name: appointment.customerName,
              date: appointment.appointmentDate,
              time: appointment.appointmentTime,
            },
          ],
        },
        {
          headers: {
            authkey: ENV.MSG91_AUTH_KEY,
            'Content-Type': 'application/json',
          },
          timeout: 10000,
        }
      );
      console.log(`[Notification][SMS] MSG91 response:`, response.data);
      return true;
    } catch (err: any) {
      console.error(`[Notification][SMS] MSG91 delivery failed:`, err.response?.data || err.message);
      return false;
    }
  }

  return false;
}

/**
 * Master notification dispatcher.
 * Handles failures gracefully, logs outcome, does not throw.
 */
export async function notifyBusinessOwner(appointment: IAppointment): Promise<'SENT' | 'FAILED' | 'SKIPPED'> {
  const channel = ENV.NOTIFICATION_CHANNEL;
  const messageText = formatNotificationMessage(appointment);

  console.log('\n==================================================');
  console.log('[BUSINESS OWNER NOTIFICATION LOG]');
  console.log(`Channel: ${channel.toUpperCase()}`);
  console.log('--------------------------------------------------');
  console.log(messageText);
  console.log('==================================================\n');

  if (channel === 'mock') {
    console.log(`[Notification] Channel is MOCK: Notification logged above successfully.`);
    return 'SENT';
  }

  if (channel === 'none') {
    return 'SKIPPED';
  }

  let waSuccess = false;
  let smsSuccess = false;

  if (channel === 'whatsapp' || channel === 'both') {
    waSuccess = await sendWhatsAppNotification(appointment, messageText);
  }

  if (channel === 'sms' || channel === 'both') {
    smsSuccess = await sendSmsNotification(appointment, messageText);
  }

  const anySuccess = waSuccess || smsSuccess;
  return anySuccess ? 'SENT' : 'FAILED';
}
