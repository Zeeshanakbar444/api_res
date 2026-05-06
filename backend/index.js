import dotenv from "dotenv";
dotenv.config();

import express from "express";
import upload from "./lib/upload.js";
import fs from "fs";
import extractInfoFromCV from "./lib/openAi.js"
import { PDFParse } from 'pdf-parse';
const app = express()
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get("/", (req, res) => {
  res.send("App is running...");
});


app.post("/upload" , upload.single("cv"),async(req,res)=>{
    const file = req.file.filename;
   const filePath = req.file.path;
    console.log(filePath)
    const cvText = fs.readFileSync(filePath);
    const parser = new PDFParse({data: cvText });
    const result = await parser.getText();
    
let response =await extractInfoFromCV(result.text);
    return res.status(200).json({message:"file uploaded successfully" , response})
})


// Start server
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});