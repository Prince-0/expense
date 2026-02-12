const express = require('express');
const Router = express.Router();

const expenseController = require('../controller/expenseController');

Router.post('/addExpense',expenseController.addExpense);
Router.get('/getExpense', expenseController.getExpense);
Router.delete('/deleteExpense/:id', expenseController.deleteExpense);
Router.put('/editExpense/:id', expenseController.editExpense);

module.exports = Router;