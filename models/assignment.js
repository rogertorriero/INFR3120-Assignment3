const mongoose = require("mongoose");

//defined the schema for the assignment model
let assignmentModel = mongoose.Schema({
    name: String,
    course: String,
    dueDate: Date,
    priority: String,
    status: String
},
{
    collection: "assignments"
});

module.exports = mongoose.model('Assignment', assignmentModel);