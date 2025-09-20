
const express = require("express");
const redis =require("redis");
const os = require('os');

const redis_port = 6379;
const redis_host = 'redis'

const redisClinent = redis.createClient({
  url: `redis://${redis_host}:${redis_port}`
});
redisClinent.on('error', (err) => console.log('Redis Client Error', err));
redisClinent.on('connect', () => console.log('Redis connected successfully'));
redisClinent.connect();

console.log("--------------1------: ");
console.log("--------------------------1------: ");
console.log("--------------------------1------: ");

const port = process.env.PORT || 4000;
const app = express();
app.listen(port,() => console.log(`app is running on port : ${port}`))

app.get('/', (req, res) => {
  res.send('<h1>Hello World! ahmed mohammed << in dockerhub  we are push only </h1>');

  console.log("os.hostname() is : ",os.hostname());

});
// connection const {second} = 

const mongoose = require("mongoose");

const db_user = 'root'
const db_password = 'example'
const db_port = '27017'
const db_host = 'mongodb'
const url = `mongodb://${db_user}:${db_password}@${db_host}:${db_port}`;
console.log("usl is : ",url);
mongoose
.connect(url)
.then(() => console.log('DB connected successful.................'))
.catch((err) => console.log('faild to connect database' + err));
// const url = 'mongodb://${bd_user}:${bd_password}@${db_host}:${bd_port}';
// mongoose.connect(url)
// connection const {second} = 


const    {Client }  = require('pg')
const pgdb_user = 'root'
const pgdb_password = 'example'
const pgdb_port = '5432'
const pgdb_host = 'postgres'
const pgdb_name = 'mydb'; // <-- حدد اسم قاعدة البيانات هنا

const pgurl = `postgresql://${pgdb_user}:${pgdb_password}@${pgdb_host}:${pgdb_port}/${pgdb_name}`;

console.log("usl is : ",pgurl);
const client = new  Client({
  connectionString: pgurl,
});
client
.connect().then(() => console.log('pg postgress connected successful.................')).catch((err) => console.log('faild to connect postgress database' + err));



// const url = 'mongodb://${bd_user}:${bd_password}@${db_host}:${bd_port}';
// mongoose.connect(url)
// const url = 'mongodb://${bd_user}:${bd_password}@${db_host}:${bd_port}';
// mongoose.connect(url)




app.get('/data', async(req,res) =>{
  const products = await redisClinent.get('products');
  
  res.send(`<h1>Hello Ahmed mohy!</h1>  <h2>${products}</h2>`);
  
})
app.get('/',(req,res) =>{
  redisClinent.set('products','products.......');
  res.send('<h1>Hello Ahmed .............!</h1>');


})

const dd="";
dd.app