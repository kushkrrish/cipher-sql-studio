const Assignment=require("../models/assignment");

class AssignmentRepository{
    constructor(){
        this.model=Assignment;
    }

    async getAllAssignments(){
        try {
            const assignments=await this.model.find({},"title description question ");
            return assignments;
        } catch (error) {
            throw new Error("Failed to fetch assignments: "+error.message);
        }
    }

    async getAssignmentById(id){
        try {
            const assignment=await this.model.findById(id);
            return assignment;
        } catch (error) {
            throw new Error("Failed to fetch assignment: "+error.message);
        }
    }
}

module.exports=AssignmentRepository;