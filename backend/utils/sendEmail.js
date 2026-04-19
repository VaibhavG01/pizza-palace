import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `Pizza Palace <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-w: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
          <div style="background-color: #D32F2F; padding: 20px; text-align: center;">
             <h1 style="color: white; margin: 0; font-family: serif;">Pizza Palace</h1>
          </div>
          <div style="padding: 30px; background-color: #f9f9f9; color: #333;">
            ${options.html}
          </div>
          <div style="background-color: #121212; padding: 15px; text-align: center; color: #888; font-size: 12px;">
             &copy; ${new Date().getFullYear()} Pizza Palace, Nagpur. All rights reserved.
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Email failed to send:', error);
  }
};

export default sendEmail;
