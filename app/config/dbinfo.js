const mysql = require('mysql')

const db = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password:'password',
    database: 'jokesdb'
});

db.connect((error) =>{
    if(error){
        console.error('Databse connection error', error);
    }else{
        console.log("connected to the database successfullyy")
    }
});

/*let sql = 'SELECT * from jokes'
db.query(sql, (err, result)=>{
    if(err)throw err;
    console.log(result)
})*/

module.exports = db;

