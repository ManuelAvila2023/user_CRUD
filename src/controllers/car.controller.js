import { catchError } from "../middlewares/catchError.js";
import Car from "../models/car.model.js";

export const getAll = catchError(async (req, res) => {
    const results = await Car.findAll(); // Select * from cars
    return res.json(results);
});

export const create = catchError(async (req, res) => {
    const result = await Car.create(req.body); // Insert into cars values (...)
    return res.status(201).json(result);       
});

export const getOne = catchError(async (req, res) => {
    const results = await Car.findByPk(req.params.id); // Select * from cars where id = ? 
    if(!results) return res.sendStatus(404);      
    return res.json(results);
});

export const remove = catchError(async (req, res) => {
    const results = await Car.destroy({
        where: { id: req.params.id }
    }); // Delete from cars where id = ?
    if(!results) return res.sendStatus(404);      
    return res.sendStatus(204);       
});

export const update = catchError(async (req, res) => {
    const results = await Car.update(req.body, {
        where: { id: req.params.id },
        returning: true
    }); // Update cars set ... where id = ?
    if(results[0] === 0) return res.sendStatus(404);      
    return res.json(results[1][0]);       
});