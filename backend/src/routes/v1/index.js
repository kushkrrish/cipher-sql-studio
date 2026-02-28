const express = require("express");
const router = express.Router();
const assignmentRouter=require('./assignmentRouter');
const queryRouter=require('./queryRouter');
const hintRouter=require('./hintRouter');

router.use('/assignments',assignmentRouter);
router.use('/query',queryRouter);
router.use('/hints',hintRouter);
module.exports=router;