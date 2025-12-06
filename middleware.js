import express from 'express';
// const express=require('express');

const app=express();

app.use(express.json());
// frontend perspective get means we will get details from backend(role based dashboard) while post means we are sending details to backend (in form filling)
app.get('/getuser',(req,res)=>{
    res.send("api success");
})

app.put('/updateuser',(req,res)=>{
    let data=req.body;
    console.log(data);
    res.send("user updated");
});

app.delete('/deleteuser',(req,res)=>{
    let data=req.body;
    console.log(data);
    res.send("user deleted");
});

app.post('/adduser',(req,res)=>{
    let data=req.body;
    // if middeleware (app.use(express.json())) not used the data will be undefined 
    console.log(data); 
    res.send("data added");
});

app.listen(3000,()=>{
    console.log("server is running on port 3000");
})