const mongoose = require("mongoose")

function connecTodb(){
    mongoose.connect(process.env.MONGOS_URL)
    .then(()=>{
        console.log("Server is Connect to Database....")
    })
}

module.exports = connecTodb