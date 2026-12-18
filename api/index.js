import { handleApiRequest } from "../backend/dist/app.js"

export default async function handler(req, res) {
  await handleApiRequest(req, res)
}
