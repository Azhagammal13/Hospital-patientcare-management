const Appointment =require("../model/appointmentModel");

const createAppointment = async (req,res) => {
    const { patientname,doctorname,department,appointmentDate,appointmentTime,reason,mobilenumber} =req.body;
    try{
        const newAppointment = new Appointment({patientname,doctorname,department,appointmentDate,appointmentTime,reason,mobilenumber});
        await newAppointment.save();
        res.status(201).json(newAppointment);
    }catch(err){
        console.log(err.message);
        res.status(500).json({message: "Server Error"});
    }
};
const getallAppointments = async (req, res) => {
    try{
        const appointments = await Appointment.find();

        if(appointments.length === 0){
            return res.status(200).json({message: "Appointment Collection Empty"});
        }
        res.status(200).json({count: appointments.length, data: appointments});
    }catch(err){
        res.status(500).json({message: "Server Error"});
    }
};
const getappointmentById = async (req, res) => {
    const { id } = req.params;
    try{
        const appointment = await Appointment.findById(id);

        if(!appointment){
            return res.status(404).json({message: "Appointment not found"});
        }
        res.status(200).json(appointment);
    }catch(err){
        console.log(err.message);
        res.status(500).json({message: "Server Error"});
    }
}
const editAppointment = async (req, res) => {
    const { id } = req.params;

    try{
        const updatedAppointment = await Appointment.findByIdAndUpdate(id, req.body, {new: true});
        res.status(200).json({message: "Appointment data updated"});
    }catch(err){
        res.status(500).json({message: "Server Error"});
    }
};

const deletedAppointment = async (req, res) => {
    const {id} = req.params;

    try{
        const deletedAppointment = await Appointment.findByIdAndDelete(id);
        res.status(204).json({message: "Appointment Deleted"});
    }catch(err){
        res.status(500).json({message: "Server Error"});
    }
}



module.exports ={ createAppointment,getallAppointments,getappointmentById,editAppointment,deletedAppointment};