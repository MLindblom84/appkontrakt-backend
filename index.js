import express from "express";
import cors from "cors";
import axios from "axios";
import { Resend } from "resend";

const app = express();
app.use(express.json());
app.use(cors());

const resend = new Resend(process.env.RESEND_API_KEY);
const BANKID_API_URL = process.env.BANKID_API_URL || "https://appapi2.test.bankid.com/rp/v5.1";

// Example endpoint to start BankID auth
app.post("/bankid/auth", async (req, res) => {
  try {
    const { personalNumber } = req.body;
    const response = await axios.post(
      `${BANKID_API_URL}/auth`,
      { personalNumber },
      { headers: { "Content-Type": "application/json" } }
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Example endpoint to send agreement email
app.post("/send-agreement", async (req, res) => {
  try {
    const { to, subject, html } = req.body;
    const data = await resend.emails.send({
      from: "noreply@appkontrakt.se",
      to,
      subject,
      html
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
