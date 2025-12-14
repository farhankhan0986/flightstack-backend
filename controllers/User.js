const User = require("../models/User");

const getUserById = async(req, res) => {
    try {
        const {id} = req.params;
    
        const user = await User.findById(id).select("name wallet_balance")
    
        if(!user){
            return res.status(404).json({error:"User not found"})
        }

        return res.json({user});
    } catch (error) {
        console.log("getUserById error:", error)
        return res.status(400).json({error:"Server error fetching user"})
    }
}

module.exports = { getUserById };