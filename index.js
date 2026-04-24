const express = require("express") 
const app  = express() 
const getBookroute = require("./backend/router/getBookRoute")
const returnBookRoute = require("./backend/router/returnBookRoute")
const {labConnection} = require("./backend/utilities/labdb")
const cors = require('cors');

app.use(cors())
app.use(express.json())
app.use("/getbook", getBookroute)
app.use("/returnbook",returnBookRoute)

const initilizeLabraryServer = async () =>{
    try{ 
        await labConnection()

        app.listen(3006, () => {
             console.log("labrary sever started")
        })
        
    }catch(err){
        console.log("labrary menagement server err")
    }
}

initilizeLabraryServer()