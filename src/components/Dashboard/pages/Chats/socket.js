import {io} from "socket.io-client";

export const socket = io(import.meta.env.VITE_BASE_URL, {
  withCredentials: true,
  transports: ["websocket", "polling"],
  autoConnect: false,
});
socket.on("connect", () => console.log("Connected with ID:", socket.id));
socket.on("connect_error", (err) => console.log("Socket connection error:", err));