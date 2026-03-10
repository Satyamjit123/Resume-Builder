const mongoose = require("mongoose");

const data = new mongoose.Schema(
    {
        Name : String,
        Adress : String,
        ProfessionalSynopsys : String,
        TechnicalSkills : String,
        Projects : String,
        Participation : String
    }
)

const list = mongoose.model("listings",data);

module.exports = list;