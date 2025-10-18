const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors());

app.post('/api/send-order', async (req,res)=>{
  const { name,email,phone,address,cart,totalAmount,paymentMethod } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'pendelamanasa@gmail.com',
      pass: 'tolkexjbrbckvmbb' // Gmail app password
    }
  });

  const mailOptions = {
    from: 'pendelamanasa@gmail.com',
    to: 'pendelamanasa@gmail.com',
    subject: 'New Order Received',
    html: `
      <h2>New Order Details</h2>
      <p><b>Name:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Phone:</b> ${phone}</p>
      <p><b>Address:</b> ${address}</p>
      <p><b>Cart:</b> ${JSON.stringify(cart)}</p>
      <p><b>Total Amount:</b> ₹${totalAmount}</p>
      <p><b>Payment Method:</b> ${paymentMethod}</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ message: 'Email sent successfully' });
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to send email' });
  }
});

app.listen(3000, ()=>console.log('Server running on port 3000'));
