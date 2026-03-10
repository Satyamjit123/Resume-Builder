const express = require("express");
const app = express();
const port = 8000;
const mongoose= require("mongoose");
const DataType = require("./Data/DataType.js");
const path = require("path");
app.set("views",path.join(__dirname,"App"));
app.use(express.static(path.join(__dirname, "Style")));

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));

const mongoUrl = "mongodb://127.0.0.1:27017/Resume";

main()
.then(()=>{
    console.log("Database Connected");
})
.catch((error)=>{
    console.log(error);
})

async function main() {
    await mongoose.connect(mongoUrl);
};

app.get("/add-resume/id:submit",async(req,res)=> {
    const totalResume = await DataType.find({});
    res.redirect("/add-resume");
})

const deploymentTime = Date.now();
const TIME_LIMIT = 20 * 60 * 1000; 

function isFormActive() {
    return (Date.now() - deploymentTime) < TIME_LIMIT;
}

app.get("/add-resume",async(req,res)=> {
    const totalResume = await DataType.find({});
    const formActive = isFormActive();
    res.render("index.ejs",{totalResume, deploymentTime, TIME_LIMIT, formActive})
})

app.post("/resume",async(req,res)=>{
    if (!isFormActive()) {
        return res.send("Form submission time has expired!");
    }
    const { Name,Adress,ProfessionalSynopsys,TechnicalSkill,Projects,Participation } = req.body;
    const newListing = new DataType({ 
        Name,
        Adress,
        ProfessionalSynopsys,
        TechnicalSkills: TechnicalSkill,
        Projects,
        Participation 
    });
    await newListing.save();
    res.redirect("/add-resume");
})

app.get("/",(req,res)=>{
    res.send(`Server is running at ${port}`);
});

app.listen(port,(req,res)=>{
    console.log("Server Running");
});