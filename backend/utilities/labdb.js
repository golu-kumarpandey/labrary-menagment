const {Sequelize} = require("sequelize")   
const labDb = new Sequelize("mydb","root","golu",{
    host: "localhost", 
    dialect:"mysql"
}) 

const labConnection = async () => {
     try{
        await labDb.sync()
        console.log("labdb database connected")
        
     }catch(err){
        console.log("getting error",err.message)
     }
} 

module.exports = {
    labConnection,
    labDb
}


