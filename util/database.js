const {Sequelize} = require('sequelize');
console.log("Database file loaded");

const sequelize = new Sequelize('expensetracker','root','@dbquery123',{
    "host":'localhost',
    "dialect":'mysql'
});

module.exports = sequelize;