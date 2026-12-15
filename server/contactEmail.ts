import nodemailer from 'nodemailer';

const DEFAULT_CONTACT_RECIPIENT = 'maki9090love@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactEmailResult {
  status: number;
  payload: {
    ok: boolean;
    message?: string;
    error?: string;
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validates contact form payloads and delivers them via configured SMTP.
 */
export async function handleContactEmail(body: unknown): Promise<ContactEmailResult> {
  const data = (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>;
  const rawName = typeof data.name === 'string' ? data.name.trim() : '';
  const rawEmail = typeof data.email === 'string' ? data.email.trim() : '';
  const rawMessage = typeof data.message === 'string' ? data.message.trim() : '';

  if (rawName.length < 2 || rawName.length > 120) {
    return {
      status: 400,
      payload: { ok: false, error: 'Please enter a valid name (2–120 characters).' },
    };
  }
  if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 200) {
    return {
      status: 400,
      payload: { ok: false, error: 'Please enter a valid email address.' },
    };
  }
  if (rawMessage.length < 10 || rawMessage.length > 5000) {
    return {
      status: 400,
      payload: { ok: false, error: 'Please write a message between 10 and 5000 characters.' },
    };
  }

  const contactTo = (process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_RECIPIENT).trim();
  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT) || 465;
  const smtpUser = (process.env.SMTP_USER || contactTo).trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();

  if (!smtpPass || smtpPass === 'YOUR_GMAIL_APP_PASSWORD') {
    return {
      status: 503,
      payload: {
        ok: false,
        error:
          'Email delivery is not configured yet. Add your Gmail App Password to SMTP_PASS in environment variables.',
      },
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = rawName.replace(/[\r\n]+/g, ' ');
    await transporter.sendMail({
      from: `"JR Mobile Storefront" <${smtpUser}>`,
      to: contactTo,
      replyTo: rawEmail,
      subject: `JR Mobile Inquiry from ${safeName}`,
      text: [
        'New message from JR Mobile Contact Form',
        '',
        `Name: ${safeName}`,
        `Email: ${rawEmail}`,
        '',
        'Message:',
        rawMessage,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; color: #111113;">
          <h2 style="color: #FF6A00; margin-bottom: 16px;">New Inquiry — JR Mobile</h2>
          <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p><strong>Email:</strong> <a href="mailto:${escapeHtml(rawEmail)}">${escapeHtml(rawEmail)}</a></p>
          <hr style="border: none; border-top: 1px solid #e5e5ea; margin: 16px 0;" />
          <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(rawMessage)}</p>
        </div>
      `,
    });

    return {
      status: 200,
      payload: { ok: true, message: 'Message sent successfully.' },
    };
  } catch (err) {
    console.error('Failed to send contact email:', err);
    return {
      status: 502,
      payload: {
        ok: false,
        error: 'Failed to send email via SMTP. Verify SMTP_USER and SMTP_PASS.',
      },
    };
  }
}
