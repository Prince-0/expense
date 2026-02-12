const { where } = require('sequelize');
const Expense = require('../model/expenseTable');

const getExpense = async (req , res)=>{
    try {
        const expenses = await Expense.findAll();
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({error : error.message});
    }
};

const addExpense = async (req , res)=>{
    try {
        const {amount,description} = req.body;
        const expense = await Expense.create({amount,description});
        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json({error : error.message});
    }
};

const deleteExpense = async (req,res)=>{
    try {
        const expId = req.params.id;

        await Expense.destroy({where:{id:expId}});
        res.status(200).json({message: 'expense deleted'});
    } catch (error) {
        res.status(500).json({error : error.message});
    }
}

const editExpense = async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}

module.exports = {
    getExpense , addExpense , deleteExpense , editExpense
};