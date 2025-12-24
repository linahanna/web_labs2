const express=require('express');
const Course=require('./models/CoursesSchema');
const router=express.Router();
router.get('/',async(req,res)=>{
    try{
        const courses=await Course.find();
        res.json(courses);
    } catch(error){
        res.status(500).send('Server Error');
    }
});
router.get('/:id',async(req,res)=>{
    try{
        const course=await Course.findById(req.params.id);
        res.json(course);
    } catch(error){
        res.status(500).send('Server Error');
    }
});
router.post('/',async(req,res)=>{
    const {title, description, instructorName, price, category, numberOfEnrolledStudents}=req.body;
    try{
    const newCourse=new Course({
      title,
      description,
      instructorName,
      price,
      category,
      numberOfEnrolledStudents
    });
    const savedCourse=await newCourse.save();
    res.json(savedCourse);
    } catch(error){
        res.status(500).send('Server Error');
    }
});
router.put('/:id',async(req,res)=>{
    const{title, description, instructorName, price, category, numberOfEnrolledStudents}=req.body;
    try{
        const updatedCourse=await Course.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                instructorName,
                price,
                category,
                numberOfEnrolledStudents
            },
            { new: true }
        );
        res.json(updatedCourse);
    } catch(error){
        res.status(500).send('Server Error');
    }
});
router.delete('/:id',async(req,res)=>{
   try{
    const deletedCourse=await Course.findByIdAndDelete(req.params.id);
    res.json(deletedCourse);
   } catch(error){
    res.status(500).send('Server Error')
   }
});
module.exports = router;