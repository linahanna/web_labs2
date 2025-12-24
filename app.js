//const http=require('http')
//let counter=0;
//const server=http.createServer((req,res)=>{
    //if(req.url=='/'){
       // res.end('Welcome to the home page!');
    //} else if(req.url=='/about'){
       // res.end('Welcome to the about page!');
   // } else {
       // res.end('oops we cant find the page you requested');
    //}
    //console.log(`Hello request ${++counter},url is: ${req.url})`)
    //res.write("Welcome to my server!");
    //res.end();
//})
//server.listen(3000,'localhost',()=>{
    //console.log('Server is listening on port 3000');
//});
const express=require('express');
const app=express(); 
const PORT=3000;
app.use(express.json());

const dummyPosts=[
    {id:1,title:'First Post',content:'This is the content of the first post'},
    {id:2,title:'Second Post',content:'This is the content of the second post'},
];
app.get('/posts/:postId',(req,res)=>{
    const postId = parseInt(req.params.postId);
    const post = dummyPosts.find(p => p.id === postId);
    if(post){
        res.json(post);
    } else {
        res.status(404).send('Post not found');
    }
});
app.post('/posts',(req,res)=>{
    const newProductData=req.body;
    if(!newProductData.title || !newProductData.content){
        return res.status(400).send('Title and content are required');
    }
    const newPost={
        id:dummyPosts.length + 1,
        title:newProductData.title,
        content:newProductData.content
    };
    dummyPosts.push(newPost);
    res.send('Post created successfully');
}); 
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})
    
 

