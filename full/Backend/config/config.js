// const mongoose = require("mongoose");

// const chatSchema = new mongoose.model(
//     "chat_message",
//     new mongoose.Schema(
//         {
//             from:String,
//             message:String,
//             to:String
// }));

// const connectionsSchema = new mongoose.model(
//     "user_connection",
//     new mongoose.Schema({
//         uID1:String,
//         uID2:String
//     })
// );

// async function addDefaultConnection() {
//     await connectionsSchema.create({uID1:"Admin",uID2:"Admin"});
// }
// async function addDefaultUser(){
//     await chatSchema.create({from: "Admin", message: "Welcome to HandyChat!", to:"Admin"});
// }

// module.exports = {
//     addDefaultUser,
//     addDefaultConnection
// };