const express=require("express");
const router=express.Router();

const hintController=require('../../controler/hintController');

router.post('/',hintController.getHints);
module.exports=router;