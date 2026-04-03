const mongoose = require('mongoose');

async function connectDB(){
    await mongoose.connect('mongodb+srv://Backend:p123@cluster0.i17k4ph.mongodb.net/');
    console.log("connected to DB");

}

module.exports = connectDB;