const { request, response } = require('express')
const GetBookList = require('../modal/getBook')
const {currentDate,oneHoursLetterDate} = require('../service/bookService')

const addBook = async (request,response) => { 
    try{ 
       const bookDetails = {...request.body,
         "take_time":currentDate,  
         "return_time":oneHoursLetterDate
       } 

       console.log(bookDetails)

      const createBook = await GetBookList.create(bookDetails)
       response.status(201).send(createBook)  
    }catch(err){
        response.status(401).send(err.message)
    }
} 

const deleteTakebook = async (request,response) => { 
      try{
         const {id} =  request.params 
         await GetBookList.destroy({
            where : {"id":id}
         })
         response.status(201).send("book deleted suceesfully")
      }catch(err){
         response.status(401).send(err.message)
      }
}

const updateGetBook =  async (request, response) => {
    try{
        const {id}  = request.params  
        const bookDetails = request.body 
        await GetBookList.update(bookDetails) 
        response.send("update book successfully")        
    }catch(err){
        response.status(401).send(err.message)
    }
} 

const getAllBook = async (request,response) => {
     try{
        const bookList = await GetBookList.findAll()
        response.status(200).send(bookList)
     }catch(err){
        response.status(401).send(err.message)
     }
}

const getBookById = async (request, response) => { 
     try{
        const {id} = request.params 
        const singleBook = await GetBookList.findByPk(id)
        response.status(201).send(singleBook)
     }catch(err){
        response.status(401).send("book not found")
     }
}

module.exports = {
    addBook, deleteTakebook, updateGetBook, getAllBook,getBookById
}