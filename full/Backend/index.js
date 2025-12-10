const express = require("express");
const http = require("http");
const {Server} = require("socket.io");
const mongoose = require("mongoose");
const chatModel = require("./models/chatModel");

const config = require("./config/config");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Adat felvétele az adatbázisba csak egyszer
firstRun = false;

if (firstRun) {
    config.addDefaultUser();
}



io.on('connection', (socket) => {
    console.log("user connected");

    socket.on("message", (msg) => {
        console.log("message recived");
        io.emit("message", msg);
    });

    socket.on("disconnect", ()=>{
        console.log("user disconnected", socket.id);
    });
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
});