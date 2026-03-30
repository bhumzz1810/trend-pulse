import { google } from 'googleapis';
import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_SITE_URL = 'https://www.trendpulse.page';

function getClientIp(request) {
  const forwarded = request.headers['x-forwarded-for'];
  if (!forwarded) return '';
  return forwarded.split(',')[0]?.trim() || '';
}

function normalizePrivateKey(value) {
  return String(value || '').replace(/\\n/g, '\n');
}

function getMissingEnvVars() {
  const requiredKeys = [
    'GOOGLE_SHEETS_CLIENT_EMAIL',
    'GOOGLE_SHEETS_PRIVATE_KEY',
    'GOOGLE_SHEETS_SPREADSHEET_ID',
    'GMAIL_SMTP_USER',
    'GMAIL_SMTP_APP_PASSWORD',
  ];

  return requiredKeys.filter((key) => !process.env[key]);
}

async function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SHEETS_CLIENT_EMAIL,
      private_key: normalizePrivateKey(process.env.GOOGLE_SHEETS_PRIVATE_KEY),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const authClient = await auth.getClient();
  return google.sheets({
    version: 'v4',
    auth: authClient,
  });
}

function getSheetName() {
  return process.env.GOOGLE_SHEETS_SHEET_NAME || 'Subscribers';
}

async function ensureWorksheetExists(sheets, spreadsheetId, sheetName) {
  const spreadsheet = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: 'sheets.properties.title',
  });

  const hasSheet = spreadsheet.data.sheets?.some(
    (sheet) => sheet.properties?.title === sheetName
  );

  if (hasSheet) return;

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        {
          addSheet: {
            properties: {
              title: sheetName,
            },
          },
        },
      ],
    },
  });
}

async function ensureHeaderRow(sheets, spreadsheetId, sheetName) {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${sheetName}!A1:G1`,
  });

  if (response.data.values?.length) return;

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${sheetName}!A1:G1`,
    valueInputOption: 'RAW',
    requestBody: {
      values: [[
        'Subscribed At',
        'Email',
        'Source',
        'Page',
        'IP Address',
        'User Agent',
        'Status',
      ]],
    },
  });
}

async function isAlreadySubscribed(sheets, spreadsheetId, sheetName, email) {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${sheetName}!B2:B`,
  });

  const values = response.data.values || [];
  return values.some(([value]) => String(value || '').trim().toLowerCase() === email);
}

async function appendSubscriberRow(sheets, spreadsheetId, sheetName, row) {
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${sheetName}!A:G`,
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: {
      values: [row],
    },
  });
}

function createTransporter() {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: process.env.GMAIL_SMTP_USER,
      pass: process.env.GMAIL_SMTP_APP_PASSWORD,
    },
  });
}

function getSiteUrl() {
  return process.env.SITE_URL || DEFAULT_SITE_URL;
}

async function sendOwnerNotification(transporter, details) {
  const to = process.env.NEWSLETTER_NOTIFICATION_TO || process.env.GMAIL_SMTP_USER;
  const fromName = process.env.NEWSLETTER_FROM_NAME || 'TrendPulse';
  const siteUrl = getSiteUrl();

  await transporter.sendMail({
    from: `"${fromName}" <${process.env.GMAIL_SMTP_USER}>`,
    to,
    replyTo: details.email,
    subject: `New TrendPulse subscriber: ${details.email}`,
    text: [
      'A new subscriber joined TrendPulse.',
      '',
      `Email: ${details.email}`,
      `Source: ${details.source}`,
      `Page: ${details.page}`,
      `IP Address: ${details.ipAddress || 'Unavailable'}`,
      `Time: ${details.timestamp}`,
      '',
      `Site: ${siteUrl}`,
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
        <h2 style="margin: 0 0 12px;">New TrendPulse subscriber</h2>
        <p style="margin: 0 0 12px;">A new subscriber joined your list.</p>
        <ul style="padding-left: 18px; margin: 0 0 12px;">
          <li><strong>Email:</strong> ${details.email}</li>
          <li><strong>Source:</strong> ${details.source}</li>
          <li><strong>Page:</strong> ${details.page}</li>
          <li><strong>IP Address:</strong> ${details.ipAddress || 'Unavailable'}</li>
          <li><strong>Time:</strong> ${details.timestamp}</li>
        </ul>
      </div>
    `,
  });
}

async function sendSubscriberWelcome(transporter, details) {
  const fromName = process.env.NEWSLETTER_FROM_NAME || 'TrendPulse';
  const siteUrl = getSiteUrl();

  await transporter.sendMail({
    from: `"${fromName}" <${process.env.GMAIL_SMTP_USER}>`,
    to: details.email,
    subject: 'Welcome to TrendPulse',
    text: [
      `Hi,`,
      '',
      'You are now subscribed to TrendPulse.',
      'You will get sharp updates on trends, technology, growth, finance, and digital culture.',
      '',
      `Read the latest posts: ${siteUrl}/blog`,
      '',
      'Thanks,',
      'TrendPulse',
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #111827;">
        <h2 style="margin: 0 0 12px;">Welcome to TrendPulse</h2>
        <p style="margin: 0 0 12px;">You are now subscribed and will get sharp updates on trends, technology, growth, finance, and digital culture.</p>
        <p style="margin: 0;">
          <a href="${siteUrl}/blog" style="color: #0066ff; text-decoration: none;">Read the latest posts</a>
        </p>
      </div>
    `,
  });
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    return response.status(405).json({ message: 'Method not allowed.' });
  }

  const { email, source = 'site', company = '', page = '/' } = request.body || {};
  const trimmedEmail = String(email || '').trim().toLowerCase();

  if (company) {
    return response.status(200).json({ ok: true, message: 'Thanks for subscribing.' });
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return response.status(400).json({ message: 'Enter a valid email address.' });
  }

  const missingKeys = getMissingEnvVars();
  if (missingKeys.length) {
    return response.status(503).json({
      message: `Newsletter is not configured yet. Missing: ${missingKeys.join(', ')}`,
    });
  }

  const ipAddress = getClientIp(request);
  const userAgent = request.headers['user-agent'] || '';
  const sheetName = getSheetName();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const timestamp = new Date().toISOString();

  try {
    const sheets = await getSheetsClient();

    await ensureWorksheetExists(sheets, spreadsheetId, sheetName);
    await ensureHeaderRow(sheets, spreadsheetId, sheetName);

    const alreadySubscribed = await isAlreadySubscribed(sheets, spreadsheetId, sheetName, trimmedEmail);
    if (alreadySubscribed) {
      return response.status(200).json({
        ok: true,
        message: 'You are already subscribed.',
      });
    }

    await appendSubscriberRow(sheets, spreadsheetId, sheetName, [
      timestamp,
      trimmedEmail,
      source,
      page,
      ipAddress,
      userAgent,
      'active',
    ]);

    const transporter = createTransporter();
    const details = {
      email: trimmedEmail,
      source,
      page,
      ipAddress,
      timestamp,
    };

    const mailResults = await Promise.allSettled([
      sendOwnerNotification(transporter, details),
      sendSubscriberWelcome(transporter, details),
    ]);

    const mailFailed = mailResults.some((result) => result.status === 'rejected');

    return response.status(200).json({
      ok: true,
      message: mailFailed
        ? 'Subscribed and saved to the sheet, but the email confirmation could not be sent.'
        : 'Subscribed successfully. Check your inbox for the welcome email.',
    });
  } catch (error) {
    return response.status(500).json({
      message: 'Could not save your subscription right now. Please try again in a moment.',
    });
  }
}
