const  bookInput = document.getElementById("bookInput") 
const addBook = document.getElementById("addBook")
const newBookList = document.getElementById("newBookList") 
const completedBookList = document.getElementById("completedBookList")
const url = 'http://localhost:3006/getbook/' 

const isValideDate = (expireDate) => {
     const currentDate = new Date()
     const returnDate = new Date(expireDate)
     return  currentDate > returnDate
} 


const formateDate = (dateString) => {
    const dateObj = new Date(dateString) 
    return dateObj.toLocaleString() 
}

const createNewBook = async (bookDetails) => { 
    await axios.post(url,bookDetails) 
}

async function deleteAndAdded(id,book_name, take_time, return_time, pay_amount){ 
      
    const details =  {
         book_name, 
         take_time, 
         return_time, 
         pay_amount
    }

    

    await axios.post("http://localhost:3006/returnbook", details)
    await axios.delete(`http://localhost:3006/getbook/${id}`)
    dispayNewBook()
    
}


const dispayNewBook =  async (e) => { 
     newBookList.textContent =  ""
     const bookList = await axios.get(url) 
     for(let obj of bookList.data){
        const {id,book_name, take_time, return_time} = obj 

        const newBookContent = document.createElement("div") 
        newBookContent.classList.add("new_book_content") 
        newBookList.appendChild(newBookContent) 

        const inputBox = document.createElement("div") 
        inputBox.classList.add("input_box")  
        newBookContent.appendChild(inputBox)    
        
        const amountInput = document.createElement("input") 
        amountInput.value =  300 
        amountInput.type = "number"
        inputBox.appendChild(amountInput)  
         
        const payButton = document.createElement("button") 
        payButton.onclick = () => {
            deleteAndAdded(id,book_name, take_time, return_time, 300)
        }
        payButton.classList.add("pay_button") 
        payButton.textContent =  "Pay button" 
        inputBox.appendChild(payButton)
        
        

        const bookName = document.createElement("p") 
        bookName.classList.add("book_name")
        bookName.textContent = `Book Name : ${book_name}`
        newBookContent.appendChild(bookName) 

        const timeTaken = document.createElement("p") 
        timeTaken.textContent = `current time: ${formateDate(take_time)}`  
        timeTaken.classList.add("take_time")  
        newBookContent.appendChild(timeTaken) 
        
        const returnTime = document.createElement("p") 
        returnTime.textContent = `return time: ${formateDate(return_time)}` 
        returnTime.classList.add("return_name") 
        newBookContent.appendChild(returnTime)
        
        const pay = document.createElement("p")  
        pay.textContent =`pay maount: 0`  
        pay.classList.add("pay_amount") 
        newBookContent.appendChild(pay)

        const returnButton = document.createElement("button")
        returnButton.onclick = () => {
            const isValid =  isValideDate(return_time)
            console.log("button click", isValid)
            if(isValid){
                inputBox.classList.add("active")
            }else{
               deleteAndAdded(id,book_name, take_time, return_time, 0)
            }
           
          
        }
        returnButton.classList.add('return_button')  
        returnButton.textContent = `return` 
        newBookContent.appendChild(returnButton)

        
        // input box
        

        
     }
}

 
addBook.addEventListener("click", async ()=>{ 
      const bookInputValue =  bookInput.value
      if (!bookInputValue) return 

      const bookDetail =  { 
         book_name:  bookInputValue 
      } 
      createNewBook(bookDetail)
      dispayNewBook()

      bookInput.value = ""
})


dispayNewBook()