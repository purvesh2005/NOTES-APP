const express = require('express');
const dns = require('dns');
const noteModel = require('./models/notes.model');

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

const app = express();

app.use(express.json());

app.post("/notes",async(req,res)=>{
    const data = req.body;

    await noteModel.create({
        title : data.title,
        description : data.description,
    });
    res.status(201).json({
        message:"notes created successfully"
    });


});

app.get("/notes",async(req,res)=>{
    const notes = await noteModel.find();

    res.status(200).json({
        notes : notes,
    })
})
module.exports = app;