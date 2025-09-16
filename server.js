import { WebSocketServer } from "ws";

// Start a server on port 8080
const wss = new WebSocketServer({ port: 8080 });

// When someone connects
wss.on("connection", (ws) => {
  console.log("New client connected");

  // When that person sends a message
  ws.on("message", (msg) => {
    // Send the message to EVERYONE
    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(msg.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("Client disconnected");
  });
});

console.log("✅ WebSocket server running on ws://localhost:8080");
