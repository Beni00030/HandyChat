const mongoose = require("mongoose");

const chatSchema = new mongoose.model(
    "chat_message",
    new mongoose.Schema(
        {
            name:String,
            message:String,
            to:String
        }
    )
);

function saveMessage(userName, Message){
    chatSchema.create({name:userName,message:Message});
}

async function getMessagesBetween(User1,User2){
    return await chatSchema.find({
        $or: [
            { $and: [ { name: User1 }, { to: User2 } ] },
            { $and: [ { name: User2 }, { to: User1 } ] }
        ]
    }).select("name message to").exec();
}

async function getAllConnections(User){
    return await chatSchema.find({ name : User}).distinct("to").select("to").exec();
}

module.exports = {
    saveMessage,
    getMessagesBetween,
    getAllConnections
};