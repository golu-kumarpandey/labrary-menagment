const express = require("express")  
const route = express.Router() 
const {addReturnBook,getAllReturnBook} = require("../controller/returnBookController")

route.post("/",addReturnBook)  
route.get("/", getAllReturnBook)

module.exports = route 

