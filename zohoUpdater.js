import axios from "axios";
import { getRecordIdByProjectId } from "./utils.js";

export async function updateZohoRecord({ projectId, action, phone, timestamp }) {
  const recordId = await getRecordIdByProjectId(projectId);
  if (!recordId) {
    console.warn("No record found for project:", projectId);
    return;
  }

  const statusMap = {
    yes: "Installation Completed",
    no: "Installation Not Completed",
    callback: "Callback Requested"
  };

  const url = `https://creator.zoho.in/api/v2/${process.env.ZOHO_APP_LINK_NAME}/report/${process.env.ZOHO_REPORT_LINK_NAME}/${recordId}`;
  const payload = {
    data: {
      Status: statusMap[action] || "Unknown",
      Updated_By: phone,
      Updated_At: timestamp
    }
  };

  await axios.put(url, payload, {
    headers: {
      Authorization: `Zoho-oauthtoken ${process.env.ZOHO_ACCESS_TOKEN}`,
      "Content-Type": "application/json"
    }
  });

  console.log(`Updated Zoho for ${projectId} → ${statusMap[action]}`);
}
