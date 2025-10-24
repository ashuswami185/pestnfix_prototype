import nodemailer from 'nodemailer';

export function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    throw new Error('SMTP credentials missing (SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS)');
  }
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendBookingEmail(to: string, booking: {
  service: string; name: string; email: string; phone: string; address: string; message?: string;
}) {
  const transporter = createTransport();
  const from = process.env.MAIL_FROM || 'no-reply@pestnfix.com';
  const subject = `New Booking: ${booking.service} - ${booking.name}`;
  const text = `New booking received\n\nService: ${booking.service}\nName: ${booking.name}\nEmail: ${booking.email}\nPhone: ${booking.phone}\nAddress: ${booking.address}\nMessage: ${booking.message || ''}`;
  const html = `
    <h2>New booking received</h2>
    <ul>
      <li><strong>Service:</strong> ${booking.service}</li>
      <li><strong>Name:</strong> ${booking.name}</li>
      <li><strong>Email:</strong> ${booking.email}</li>
      <li><strong>Phone:</strong> ${booking.phone}</li>
      <li><strong>Address:</strong> ${booking.address}</li>
      <li><strong>Message:</strong> ${booking.message || ''}</li>
    </ul>
  `;
  await transporter.sendMail({ from, to, subject, text, html });
}

export async function sendBookingConfirmationEmail(booking: {
  service: string; name: string; email: string; phone: string; address: string; message?: string;
}) {
  const transporter = createTransport();
  const from = process.env.MAIL_FROM || 'Pestnfix@gmail.com';
  const to = booking.email;
  const subject = `Booking Confirmation - ${booking.service}`;
  const text = `Dear ${booking.name},\n\nThank you for choosing PestnFix! We have received your booking request for ${booking.service}.\n\nBooking Details:\nService: ${booking.service}\nName: ${booking.name}\nEmail: ${booking.email}\nPhone: ${booking.phone}\nAddress: ${booking.address}\nMessage: ${booking.message || 'None'}\n\nWe will contact you within 24 hours to confirm your appointment and provide further details.\n\nBest regards,\nPestnFix Team\n\nContact: +91 8003032800\nEmail: infopestnfix.com\nAddress: Apex Mall, Lal kothi, Jaipur`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333;">Dear ${booking.name},</h2>
      <p>Thank you for choosing PestnFix! We have received your booking request for <strong>${booking.service}</strong>.</p>
      
      <h3 style="color: #333;">Booking Details:</h3>
      <ul style="list-style: none; padding: 0;">
        <li><strong>Service:</strong> ${booking.service}</li>
        <li><strong>Name:</strong> ${booking.name}</li>
        <li><strong>Email:</strong> ${booking.email}</li>
        <li><strong>Phone:</strong> ${booking.phone}</li>
        <li><strong>Address:</strong> ${booking.address}</li>
        <li><strong>Message:</strong> ${booking.message || 'None'}</li>
      </ul>
      
      <p>We will contact you within 24 hours to confirm your appointment and provide further details.</p>
      
      <p>Best regards,<br>PestnFix Team</p>
      
      <hr style="border: 1px solid #eee; margin: 20px 0;">
      <p style="font-size: 12px; color: #666;">
        Contact: +91 8003032800<br>
        Email: infopestnfix.com<br>
        Address: Apex Mall, Lal kothi, Jaipur
      </p>
    </div>
  `;
  await transporter.sendMail({ from, to, subject, text, html });
}

export async function sendContactEmail(to: string, message: { name: string; email: string; message: string }) {
  const transporter = createTransport();
  const from = process.env.MAIL_FROM || 'no-reply@pestnfix.com';
  const subject = `New Contact Message - ${message.name}`;
  const text = `New contact message received\n\nName: ${message.name}\nEmail: ${message.email}\nMessage: ${message.message}`;
  const html = `
    <h2>New contact message</h2>
    <ul>
      <li><strong>Name:</strong> ${message.name}</li>
      <li><strong>Email:</strong> ${message.email}</li>
    </ul>
    <p>${message.message}</p>
  `;
  await transporter.sendMail({ from, to, subject, text, html });
}

export async function sendContactConfirmationEmail(message: { name: string; email: string; message: string }) {
  const transporter = createTransport();
  const from = process.env.MAIL_FROM || 'Pestnfix@gmail.com';
  const to = message.email;
  const subject = `We received your message - PestnFix`;
  const text = `Dear ${message.name},\n\nThanks for reaching out to PestnFix. We have received your message and will get back to you within 24 hours.\n\nYour message:\n${message.message}\n\nBest regards,\nPestnFix Team\n\nContact: +91 8003032800\nEmail: infopestnfix.com\nAddress: Apex Mall, Lal kothi, Jaipur`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333;">Dear ${message.name},</h2>
      <p>Thanks for reaching out to PestnFix. We have received your message and will get back to you within 24 hours.</p>
      <p style="white-space: pre-wrap;">${message.message}</p>
      <p>Best regards,<br>PestnFix Team</p>
      <hr style="border: 1px solid #eee; margin: 20px 0;">
      <p style="font-size: 12px; color: #666;">
        Contact: +91 8003032800<br>
        Email: infopestnfix.com<br>
        Address: Apex Mall, Lal kothi, Jaipur
      </p>
    </div>
  `;
  await transporter.sendMail({ from, to, subject, text, html });
}

