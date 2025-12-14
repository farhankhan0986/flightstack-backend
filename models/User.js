const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name:{
        type: String,   
    },
    email:{
        type: String,
        unique: true
    },
    wallet_balance:{
        type: Number,
        default: 50000
    }
}, {timestamps: true})

const User = mongoose.model("user", UserSchema);

module.exports = User;
