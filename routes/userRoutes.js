const express = require("express");
const router =express.Router();

const { getUsers, updateUser, deleteUser} =require("../controller/userController");

router.get("/user",getUsers);
router.put("/user/:id",updateUser);
router.delete("user/:id",deleteUser);

module.exports = router;