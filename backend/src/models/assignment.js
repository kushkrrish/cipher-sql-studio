const mongoose=require("mongoose");

const columnSchema=new mongoose.Schema({
    columnName:String,
    dataType:String,
});

const sampleTableSchema=new mongoose.Schema({
    tableName:String,
    columns:[columnSchema],
    rows:[mongoose.Schema.Types.Mixed],
});


const assignmentSchema=new mongoose.Schema({
    title:String,
    description:String,
    sampleTables:[sampleTableSchema],
    question:String,
    expectedQuery: { type: String, required: true },
  },  { timestamps: true }
);
module.exports=mongoose.model("Assignment",assignmentSchema);