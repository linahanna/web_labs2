const express=require('express');
const app=express(); 
const PORT=3000;
const url='mongodb://localhost:27017/'
app.use(express.json());
app.use(express.static('public'));
const mongoose=require('mongoose');
const router = require('./courses')
app.use('/courses',router
);
const databaseConnect=async()=>{
    try{
        await mongoose.connect(url);
        console.log('Successful Connection to MongoDB');
    } catch(error){
        console.log(error);
    }
};
databaseConnect();
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})