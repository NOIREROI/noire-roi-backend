export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, website, volume } = req.body;

  const nodemailer = require("nodemailer");

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.SALES_TO,
    subject: "New ROI Lead",
    text: `Name: ${name}\nEmail: ${email}\nWebsite: ${website}\nVolume: ${volume}`,
  });

  return res.status(200).json({ success: true });
}
