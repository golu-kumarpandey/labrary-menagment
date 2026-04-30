
const { request, response } = require("express")
const ReturnBookList = require("../modal/returnBook")  
const {currentDate, oneHoursLetterDate} = require("../service/bookService")
const addReturnBook = async (request,response) => {
     try{ 
        const returnBookDetails = request.body
        console.log("backend",returnBookDetails)
        await ReturnBookList.create(returnBookDetails)
        response.status(201).send("return book created successfully") 
     }catch(error){
        response.status(401).send(error.message)
     }
}

const getAllReturnBook = async (request,response) => { 
     try{ 
         const returnBookList = await ReturnBookList.findAll() 
         response.status(200).send(returnBookList)
         
     }catch(err){
        response.status(400).send("return book err",err.message)
     }
}

module.exports = {
    addReturnBook, 
    getAllReturnBook
}