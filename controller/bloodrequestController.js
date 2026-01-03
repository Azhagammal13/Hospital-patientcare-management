
const Bloodrequest =require("../model/bloodrequestModel");

const createBloodrequest = async (req,res) => {
    const { patientName,bloodGroup,units,requestType,requestedBy,mobilenumber} =req.body;
    try{
        const newBloodrequest = new Bloodrequest({patientName,bloodGroup,units,requestType,requestedBy,mobilenumber});
        await newBloodrequest.save();
        res.status(201).json();
    }catch(err){
        console.log(err.message);
        res.status(500).json({message: "Server Error"});
    }
};
const getallBloodrequests = async (req, res) => {
    try{
        const bloodrequests = await Bloodrequest.find();

        if(bloodrequests.length === 0){
            return res.status(200).json({message: "Bloodrequest Collection Empty"});
        }
        res.status(200).json({count: bloodrequests.length, data: bloodrequests});
    }catch(err){
        res.status(500).json({message: "Server Error"});
    }
};
const getbloodrequestById = async (req, res) => {
    const { id } = req.params;
    try{
        const bloodrequest = await Bloodrequest.findById(id);

        if(!bloodrequest){
            return res.status(404).json({message: "Bloodrequest not found"});
        }
        res.status(200).json(bloodrequest);
    }catch(err){
        console.log(err.message);
        res.status(500).json({message: "Server Error"});
    }
}
const editBloodrequest = async (req, res) => {
    const { id } = req.params;

    try{
        const updatedBloodrequest = await Bloodrequest.findByIdAndUpdate(id, req.body, {new: true});
        res.status(200).json({message: "Bloodrequest data updated"});
    }catch(err){
        res.status(500).json({message: "Server Error"});
    }
};

const deletedBloodrequest = async (req, res) => {
    const {id} = req.params;

    try{
        const deletedBloodrequest = await Bloodrequest.findByIdAndDelete(id);
        res.status(204).json({message: "Bloodrequest Deleted"});
    }catch(err){
        res.status(500).json({message: "Server Error"});
    }
}



module.exports ={createBloodrequest,getallBloodrequests,getbloodrequestById,editBloodrequest,deletedBloodrequest};