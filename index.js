import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { handleWebhookEvent } from "./webhookHandler.js";
import { sendInteractiveMessage } from "./whatsappSender.js";

dotenv.config();
const app = express();
app.use(bodyParser.json());

app.post("/send-whatsapp", async (req, res) => {
  const { phone, messageText, projectId } = req.body;
  try {
    await sendInteractiveMessage({ phone, messageText, projectId });
    res.status(200).json({ status: "sent" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/whatsapp-webhook", (req, res) => {
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  if (token === process.env.META_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  res.sendStatus(403);
});

app.post("/whatsapp-webhook", handleWebhookEvent);
app.listen(3000, () => console.log("Middleware running on port 3000"));
