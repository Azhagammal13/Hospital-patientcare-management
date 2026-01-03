const  express = require("express");
const router = express.Router();

const { createAppointment, getallAppointments, getappointmentById,editAppointment,deletedAppointment} = require("../controller/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", createAppointment);
router.get("/",getallAppointments);
router.get("/",getappointmentById);
router.put("/:id",editAppointment);
router.delete("/:id",deletedAppointment);

module.exports =router;

