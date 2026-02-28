const AssignmentService = require("../service/assignmentService");
const { executeQuery, compareResults } = require("../service/queryService");
const { formatErrorMesssage } = require("../utils/error");
const assignmentService = new AssignmentService();

async function runquery(req, res) {
    try {
        const { sql, assignmentId } = req.body;
        if (!sql) {
            return res.status(400).json({
                success: false,
                message: "Query cannot be empty"
            })
        }

        if (!assignmentId) {
            return res.status(400).json({ success: false, error: "assignment ID are required" });
        }
        // console.log("Received SQL query:", sql);


        const assignment = await assignmentService.getAssignmentById(assignmentId);
      
        const result = await executeQuery(sql, assignment);
        
        res.status(200).json({
            success: true,
            data: {
                ...result,
            
            }
        })
    } catch (error) {
        console.log("Error executing query:", error);
        console.log(formatErrorMesssage(error));
        res.status(400).json({
            success: false,
            message: formatErrorMesssage(error)
        })
    }
};

module.exports = {
    runquery,

};