const User = require("../model/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const registerUser = async (req ,res) =>{
    const { username,email,password,mobilenumber,role} =req.body;
    try{
        const emailCheck =await User.findOne({email});
        if(emailCheck){
            return res.status(400).json({message:"User account already exisit"});
        }

        const hashedPassword =await bcrypt.hash(password,10);
        
        const newUser =new User({username, email, password:hashedPassword, mobilenumber, role});
        await newUser.save();
        res.status(201).json({message:"User account created",newUser});
    }catch(err){
       console.log(err.message);
        res.status(500).json({message:'User account creation failed'});
    }
};


const loginUser =async (req,res) =>{
    const { email ,password} = req.body;
    try{
        const user =await User.findOne({email});
        if(!user){
             return res.status(404).json({message:"User account not found"});
        }
        const passwordMatch =await bcrypt.compare(password,user.password);
        if(!passwordMatch){
             return res.status(401).json({message:"Password Mismatch"});
        }
        const token = jwt.sign(
            { userId : user._id, username:user.username, email:user.email,number:user.mobilenumber,role:user.role},
            process.env.secret_key,
            {expiresIn:'24'}
        )
        res.status(200).json({message:"User login successful",token:token});
    }catch (err){
        console.log(err.message);
        res.status(500).json({message:'User account creation failed'});
    }
}

module.exports = {registerUser,loginUser};