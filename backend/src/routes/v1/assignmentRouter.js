const express = require("express");
const router = express.Router();
const assignmentController=require('../../controler/assignmentController');

router.get('/',assignmentController.getAllAssignments);
router.get('/:id',assignmentController.getAssignmentById);

module.exports=router;