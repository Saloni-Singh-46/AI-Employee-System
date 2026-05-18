const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/signup", async(req,res)=>{
    try{
        const {email,password} = req.body;

        const hashed = await bcrypt.hash(password,10);

        const user = new User({
            email,
            password:hashed
        });

        await user.save();

        res.json({message:"Signup successful"});
    }catch(err){
        res.status(500).json(err);
    }
});

router.post("/login", async(req,res)=>{
    try{
        const {email,password} = req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.status(400).json({
                message:"User not found"
            });
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(401).json({
                message:"Invalid password"
            });
        }

        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET
        );

        res.json({token});

    }catch(err){
        res.status(500).json(err);
    }
});

module.exports = router;