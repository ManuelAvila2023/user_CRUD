import { catchError } from "../middlewares/catchError.js";
import Product from "../models/product.model.js";

export const getAll = catchError(async (req, res) => {
    const results = await Product.findAll(); // Select * from products
    return res.json(results);
});

export const create = catchError(async (req, res) => {
    const result = await Product.create(req.body); // Insert into products values (...)
    return res.status(201).json(result);    
});
