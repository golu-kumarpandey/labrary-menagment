const {DataTypes} = require("sequelize")  
const {labDb} = require('../utilities/labdb') 

const GetBookList  =  labDb.define("GetBookList",{
    id:{
        type:DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement:true,  
        allowNull:false
    }, 
    book_name: {
        type: DataTypes.STRING,  
        allowNull: false
    }, 
    take_time: {
        type:DataTypes.DATE, 
        allowNull: false 
    }, 
    return_time:{ 
        type: DataTypes.DATE, 
        allowNull: false 
    }
},{
    tableName:"get_book_list", 
     timestamps:false 
}) 

module.exports = GetBookList   

