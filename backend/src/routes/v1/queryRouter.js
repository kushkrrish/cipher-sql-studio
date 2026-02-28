const express = require("express");
const router = express.Router();
const queryController=require('../../controler/queryController');

router.post('/execute',queryController.runquery);

module.exports=router;