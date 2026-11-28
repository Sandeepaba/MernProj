const express = require("express");
const app = express();
const connectDb = require('./config/db');  
const productRouter = require('./router/productrouter');
const PORT = 3000;



connectDb();
app.use(express.json());
app.use('/api',productRouter); 

app.get('/',(req,res)=>{
    res.send("Hello World");
})



app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})