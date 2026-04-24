const {DataTypes} = require("sequelize")
const {labDb} = require("../utilities/labdb") 

const ReturnBookList = labDb.define("ReturnBookList", {
    id:{
        type:DataTypes.INTEGER, 
        primaryKey: true, 
        allowNull: false, 
        autoIncrement: true 
    },
    book_name:{
        type: DataTypes.STRING,  
        allowNull:false 
    }, 
    take_time: {
        type: DataTypes.DATE, 
        allowNull: false
    }, 
    return_time:{
        type: DataTypes.DATE,
        allowNull: false 
    }, 
    pay_amount:{
        type: DataTypes.INTEGER, 
        allowNull: false
    }
},{
    tableName: "return_book_list", 
    timestamps: false 
})

module.exports = ReturnBookList  