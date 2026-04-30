const  bookInput = document.getElementById("bookInput") 
const addBook = document.getElementById("addBook")
const newBookList = document.getElementById("newBookList") 
const completedBookList = document.getElementById("completedBookList")
const url = 'http://localhost:3006/getbook/' 
 const currentDate = new Date()

const isValideDate = (expireDate) => {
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

async function deleteAndAdded(id, book_name, take_time, pay_amount){ 
      
    const details =  {
         book_name, 
         take_time, 
         return_time:currentDate,
         pay_amount
    }

    // console.log("pay button clicked", details)

    await axios.post("http://localhost:3006/returnbook", details)
    await axios.delete(`http://localhost:3006/getbook/${id}`)
    dispayNewBook()
    dispayReturnBook()
}


const dispayReturnBook = async () => {
    completedBookList.textContent = ""
     const returnBookList = await axios.get("http://localhost:3006/returnbook")
  

    for (obj of returnBookList["data"]){
        console.log(obj)
        const {book_name, pay_amount, return_time, take_time} = obj
        
        const returnCard = document.createElement("div")  
        returnCard.classList.add("return_card")
        completedBookList.appendChild(returnCard) 

        const bookTitle = document.createElement("p") 
         bookTitle.classList.add("book_name")  
         bookTitle.textContent = `book name: ${book_name}`
         returnCard.appendChild(bookTitle)
        
        const payAmount = document.createElement("p") 
        payAmount.classList.add("pay_amount") 
        payAmount.textContent = `pay amount: ${pay_amount}` 
        returnCard.appendChild(payAmount)  
         
        const takeDate = document.createElement("p")
        takeDate.classList.add("take_date") 
        takeDate.textContent = `Take Date: ${take_time}` 
        returnCard.appendChild(takeDate) 
        
        const returnDate = document.createElement("p") 
        returnDate.textContent = `return date: ${return_time}`
        returnDate.classList.add("return_date")  
        returnCard.appendChild(returnDate)

    }
}


const dispayNewBook =  async (e) => { 
     newBookList.textContent =  ""
     const bookList = await axios.get(url) 
     for(let obj of bookList.data){
        const {id,book_name, take_time, return_time} = obj 

        const cardContainer = document.createElement("div")
        cardContainer.classList.add("card_container") 
        newBookList.appendChild(cardContainer)
        

        const inputBox = document.createElement("div") 
        inputBox.classList.add("input_box")  
        cardContainer.appendChild(inputBox)    
        
        const amountInput = document.createElement("input") 
        amountInput.value =  300 
        amountInput.type = "number"
        inputBox.appendChild(amountInput)  
         
        const payButton = document.createElement("button") 
        payButton.onclick = () => {
            deleteAndAdded(id,book_name, take_time, 300)
        }

        payButton.classList.add("pay_button") 
        payButton.textContent =  "Pay button" 
        inputBox.appendChild(payButton)


        const newBookContent = document.createElement("div") 
        newBookContent.classList.add("new_book_content") 
        cardContainer.appendChild(newBookContent) 
        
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
            if(true){
                inputBox.classList.add("active")
                newBookContent.classList.add("hide")
            }else{
               deleteAndAdded(id,book_name, take_time, 0)
            }
        }
        returnButton.classList.add('return_button')  
        returnButton.textContent = `return` 
        newBookContent.appendChild(returnButton) 
     }
}
 
addBook.addEventListener("click", async ()=>{ 
      const bookInputValue =  bookInput.value
      if (!bookInputValue) return 

      const bookDetail =  { 
         book_name:  bookInputValue 
      } 
      await createNewBook(bookDetail)
      await dispayNewBook()

      bookInput.value = ""
})


dispayNewBook()
dispayReturnBook()