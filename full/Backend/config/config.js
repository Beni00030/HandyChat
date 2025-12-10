const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/HandyChat");
const user = mongoose.model("chat_message", new mongoose.Schema({
    name : String,
    message : String,
    to:String
}));

async function addDefaultUser(){
    await user.create({name: "Admin", message: "Welcome to HandyChat!", to:"Admin"});
}

module.exports = {
    addDefaultUser
};