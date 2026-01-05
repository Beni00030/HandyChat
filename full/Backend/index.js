const express = require("express");
const http = require("http");
const {Server} = require("socket.io");
const mongoose = require("mongoose");
const chatModel = require("./models/chatModel");
const connectionModel = require("./models/connectionModel");


const config = require("./config/config");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // allow all origins for development
    methods: ["GET", "POST"],
    credentials: true
  }
});

mongoose.connect("mongodb://127.0.0.1:27017/HandyChat")
    .then(()=>{console.log("MongoDB connected");})
    .catch((err) => {console.log("MongoDB connection error:", err);});

// Adat felvétele az adatbázisba csak egyszer
// firstRun = false;

// if (firstRun) {
//     config.addDefaultUser();
//     config.addDefaultConnection();
// }

connectionModel.getAllConnections("Admin").then((msg) => {
    console.log(msg);
});

var userMap = new Map();


io.on('connection', (socket) => {
    console.log("user connected");

    socket.on( "login", (login) => {
        userMap.set(socket.id, login.username);
        console.log("user logged in:", login.username);
        io.emit("userlist", Array.from(userMap.values()));
    });

    socket.on("message", (msg) => {

        const message = {from: msg.name, to: msg.to, text: msg.message};
        const scoket = getSocketIdByUsername(msg.to);
        if (scoket) {
            io.to(scoket).emit("message", message);
        }
        console.log("message recived");
    });

    socket.on("disconnect", ()=>{
        userMap.delete(socket.id);
        console.log("user disconnected", socket.id);
    });
});

function getSocketIdByUsername(username) {
    for (let [socketId, name] of userMap.entries()) {
        if (name === username) {
            return socketId;
        }
    }
    return null;
}

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
});