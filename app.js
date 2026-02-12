const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const expenseRouter = require('./router/expenseRouter');
app.use('/expense',expenseRouter);

app.use(express.static('public'));

const db = require('./util/database');
require('./model/expenseTable');

(async () =>{
    try{
        await db.authenticate();
        console.log('DB connected.');

        await db.sync({force:false});
        console.log('DB synced.');

        app.listen(3000, ()=>{
            console.log('Server Started');
        });
    }
    catch(err){
        console.log(err);
    }
})();
