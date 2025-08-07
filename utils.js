export function parseButtonPayload(id) {
  const parts = id.split("_");
  return {
    action: parts[1],
    projectId: parts.slice(2).join("_")
  };
}

export async function getRecordIdByProjectId(projectId) {
  const map = {
    "LVS-BLR-2398": "5143020000003120001"
  };
  return map[projectId] || null;
}
