const hintService=require('../service/hintService');
const AssignmentService=require('../service/assignmentService');

const assignmentService=new AssignmentService();

async function getHints(req,res){
    try {
        const {assignmentId,userSql,errorMessage}=req.body;
        if(!assignmentId){
            return res.status(400).json({ success: false, error: "Assignment ID is required" });
        }
         console.log("Hint request for assignment:", assignmentId)   
         
        const assignment=await assignmentService.getAssignmentById(assignmentId);
        console.log("Question found:", assignment.question)
        const hint=await hintService.getHint(assignment.question,userSql,errorMessage,assignment.sampleTables);
        res.status(200).json({ success: true, data: hint });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
module.exports={
    getHints
};