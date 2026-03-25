import db from '../db.js';

export const createInventoty = (req,res)=>{
    const { supplier_id, product_name, quantity, price } = req.body;

    if (quantity < 0) {
        return res.status(400).json({
            message: "Quantity must be greater than or equal to 0"
        });
    }

    if (price <= 0) {
        return res.status(400).json({
           message: "Price must be greater than 0"
        });
    }

    if (!supplier_id) {
        return res.status(400).json({
            message: "Supplier id is required"
        });
    }

    db.query("INSERT into inventory (supplier_id, product_name, quantity,price) VALUES (?,?,?,?)",[supplier_id, product_name, quantity, price],
        (err,result) => { 
            if(err) return res.status(500).send(err);
            return res.send("inventory added",result);
        }
    )
}

export const getInventory = (req,res) => {
    db.query("SELECT supplier_id, SUM(quantity * price) AS total_value FROM inventory GROUP BY supplier_id ORDER BY total_value DESC",(err,result)=>{
            if(err) return res.status(500).send(err);
            return res.send(result);
    })
}