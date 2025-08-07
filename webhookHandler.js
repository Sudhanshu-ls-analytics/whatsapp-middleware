import { parseButtonPayload } from "./utils.js";
import { updateZohoRecord } from "./zohoUpdater.js";

export async function handleWebhookEvent(req, res) {
  try {
    const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (!message || message.type !== "interactive") return res.sendStatus(200);

    const buttonId = message.interactive?.button_reply?.id;
    const phone = message.from;
    const { action, projectId } = parseButtonPayload(buttonId);

    await updateZohoRecord({ projectId, action, phone, timestamp: new Date().toISOString() });
    res.sendStatus(200);
  } catch (err) {
    console.error("Webhook error:", err.message);
    res.sendStatus(500);
  }
}
