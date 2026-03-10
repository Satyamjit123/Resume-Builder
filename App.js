const mongoose= require("mongoose");
const data = require("../Data/Data.js");
const DataType = require("../Data/DataType.js");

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