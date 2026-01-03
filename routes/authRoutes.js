const express = require("express");
const router =  express.Router();

const {registerUser, loginUser} =require("../controller/authController");


router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/test",(req,res) =>{
    response.json({message:"Auth route working"});
});

module.exports = router;