const AssignmentRepository = require("../repositiory/assignmentRepository");
;

 class AssignmentService{
    constructor(){
        this.AssignmentRepo=new AssignmentRepository();
    }

    async getAllAssignments(){
        try {
            const Assignments=await this.AssignmentRepo.getAllAssignments();
            return Assignments;
        } catch (error) {
            throw new Error("Failed to get assignments: "+error.message);
        }
    }

    async getAssignmentById(id){
        try {
            const assignment=await this.AssignmentRepo.getAssignmentById(id);
            return assignment;
        } catch (error) {
            throw new Error("Failed to get assignment: "+error.message);
        }
    }
 }

 module.exports=AssignmentService;

