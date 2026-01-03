const express = require("express");
const  router = express.Router();

const { createBloodrequest, getbloodrequestById, editBloodrequest, deletedBloodrequest } = require("../controller/bloodrequestController");
const { getallAppointments } = require("../controller/appointmentController");

router.post("/",createBloodrequest);
router.get("/:id",getbloodrequestById);
router.get("/",getallAppointments);
router.put("/:id",editBloodrequest);
router.delete("/:id",deletedBloodrequest);

module.exports =router;
