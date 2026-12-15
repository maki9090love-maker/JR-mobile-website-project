import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: '.env.local' });
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const DEFAULT_CONTACT_RECIPIENT = 'maki9090love@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/contact', async (req, res) => {
    const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (rawName.length < 2 || rawName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter a valid name (2–120 characters).' });
      return;
    }
    if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 200) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (rawMessage.length < 10 || rawMessage.length > 5000) {
      res.status(400).json({ ok: false, error: 'Please write a message between 10 and 5000 characters.' });
      return;
    }

    const contactTo = (process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_RECIPIENT).trim();
    const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const smtpUser = (process.env.SMTP_USER || contactTo).trim();
    const smtpPass = (process.env.SMTP_PASS || '').trim();

    if (!smtpPass || smtpPass === 'YOUR_GMAIL_APP_PASSWORD') {
      res.status(503).json({
        ok: false,
        error: 'Email delivery is not configured yet. Add your Gmail App Password to SMTP_PASS in .env.local and restart the server.',
      });
      return;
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
          `New message from JR Mobile Contact Form`,
          ``,
          `Name: ${safeName}`,
          `Email: ${rawEmail}`,
          ``,
          `Message:`,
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

      res.json({ ok: true, message: 'Message sent successfully.' });
    } catch (err) {
      console.error('Failed to send contact email:', err);
      res.status(502).json({
        ok: false,
        error: 'Failed to send email via SMTP. Verify SMTP_USER and SMTP_PASS in .env.local.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JR Mobile server running at http://localhost:${PORT}/`);
  });
}

startServer();
