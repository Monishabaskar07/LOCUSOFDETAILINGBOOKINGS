import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: parseInt(process.env.PORT || '5000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  MONGODB_URI: process.env.MONGODB_URI || '',
  BUSINESS_NAME: process.env.BUSINESS_NAME || 'LOCUS OF DETAILING',
  BUSINESS_PHONE: process.env.BUSINESS_PHONE || '+917200772103',
  BUSINESS_TIMEZONE: process.env.BUSINESS_TIMEZONE || 'Asia/Kolkata',

  // Notifications
  NOTIFICATION_CHANNEL: (process.env.NOTIFICATION_CHANNEL || 'mock') as 'whatsapp' | 'sms' | 'both' | 'none' | 'mock',

  // WhatsApp Business Cloud API
  WHATSAPP_PHONE_NUMBER_ID: process.env.WHATSAPP_PHONE_NUMBER_ID || '',
  WHATSAPP_ACCESS_TOKEN: process.env.WHATSAPP_ACCESS_TOKEN || '',
  WHATSAPP_BUSINESS_RECIPIENT_PHONE: process.env.WHATSAPP_BUSINESS_RECIPIENT_PHONE || '+917200772103',
  WHATSAPP_TEMPLATE_NAME: process.env.WHATSAPP_TEMPLATE_NAME || 'car_wash_appointment_notification',

  // SMS Gateway
  SMS_PROVIDER: (process.env.SMS_PROVIDER || 'twilio') as 'twilio' | 'msg91',
  TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID || '',
  TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN || '',
  TWILIO_FROM_PHONE: process.env.TWILIO_FROM_PHONE || '',
  MSG91_AUTH_KEY: process.env.MSG91_AUTH_KEY || '',
  MSG91_SENDER_ID: process.env.MSG91_SENDER_ID || '',
  MSG91_TEMPLATE_ID: process.env.MSG91_TEMPLATE_ID || '',
};
