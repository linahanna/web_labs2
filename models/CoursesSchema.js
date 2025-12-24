const mongoose = require('mongoose');
const coursesSchema = new mongoose.Schema({
 title: String,
 description: String,
 instructorName: String,
 price: Number,
 category: String,
 numberOfEnrolledStudents: {type:Number, default:0} 
});
module.exports = mongoose.model('Courses', coursesSchema);