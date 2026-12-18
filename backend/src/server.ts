import http from "node:http"
import { handleApiRequest } from "./app.js"

const port = Number.parseInt(
  process.env.BACKEND_PORT || process.env.PORT || "5000",
  10,
)

const server = http.createServer((req, res) => {
  void handleApiRequest(req, res)
})

server.listen(Number.isInteger(port) ? port : 5000, () => {
  console.log(
    `[zek-backend] REST API listening on http://localhost:${
      Number.isInteger(port) ? port : 5000
    }`,
  )
})
