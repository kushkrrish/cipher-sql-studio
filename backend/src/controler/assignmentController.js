const AssignmentService=require("../service/assignmentService");


const assignmentService=new AssignmentService();

async function getAllAssignments(req,res){
    try {
        const assignments=await assignmentService.getAllAssignments();
        res.status(200).json({ success: true, data: assignments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function getAssignmentById(req,res){
    try {
        const { id } = req.params; 
        const assignment=await assignmentService.getAssignmentById(id);
        res.status(200).json({ success: true, data: assignment });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

module.exports={
    getAllAssignments,
    getAssignmentById
}