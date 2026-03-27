const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  }
});

transporter.sendMail({
  from: process.env.SMTP_USER,
  to: process.env.SMTP_USER, // send to yourself!
  subject: 'Test email from Nava Paridhan',
  text: 'It works!'
}, (err, info) => {
  console.log('ERROR?', err);
  console.log('INFO', info);
});