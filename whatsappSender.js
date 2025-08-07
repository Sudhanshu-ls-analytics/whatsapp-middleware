import axios from "axios";

export async function sendInteractiveMessage({ phone, messageText, projectId }) {
  const payload = {
    messaging_product: "whatsapp",
    to: phone,
    type: "interactive",
    interactive: {
      type: "button",
      body: { text: messageText },
      action: {
        buttons: [
          {
            type: "reply",
            reply: {
              id: `installation_yes_${projectId}`,
              title: "Yes"
            }
          },
          {
            type: "reply",
            reply: {
              id: `installation_no_${projectId}`,
              title: "No"
            }
          },
          {
            type: "reply",
            reply: {
              id: `callback_${projectId}`,
              title: "Call Me"
            }
          }
        ]
      }
    }
  };

  const response = await axios.post(
    `https://graph.facebook.com/v19.0/${process.env.WHATSAPP_PHONE_ID}/messages`,
    payload,
    {
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data;
}
