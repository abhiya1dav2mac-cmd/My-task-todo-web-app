const app = require("./src/app")

require("dotenv").config()

const connecTodb =  require("./src/config/Database2")

connecTodb()


app.listen(3000, ()=>{
    console.log("server is start...")
})