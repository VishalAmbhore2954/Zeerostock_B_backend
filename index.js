import express from 'express';
import supplierRoute from './routes/supplierRoute.js';
import inventoryRoute from './routes/inventoryRoute.js'

const app = express();
const PORT = 2500;

app.get('/',(req,res)=>{
    res.send("Welcome to zeerostock B backend");
})

app.use(express.json());

app.use('/api/supplier',supplierRoute);
app.use('/api/inventory',inventoryRoute);


app.listen(PORT,()=>{
    console.log("App is running on on 2500");
})

