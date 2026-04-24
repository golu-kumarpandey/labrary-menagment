const express = require ("express") 
const route = express.Router()  
const {addBook,deleteTakebook,getAllBook,updateGetBook,getBookById} = require("../controller/getBookController")

route.post("/",addBook) 
route.delete("/:id",deleteTakebook)
route.get("/",getAllBook) 
route.put("/:id",updateGetBook)
route.get("/:id",getBookById)

module.exports = route 
