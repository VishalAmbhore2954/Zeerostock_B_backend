import db from '../db.js';

export const createSupplier = (req,res)=>{
    const { name, city } = req.body;

    db.query("INSERT into suppliers (name, city) VALUES (?,?)",[name,city],
        (err,result) => { 
            if(err) return res.status(500).send(err);
            return res.send("Supplier added",result);
        }
    )
}
