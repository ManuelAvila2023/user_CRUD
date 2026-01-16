import { catchError } from "../middlewares/catchError.js";
import User from "../models/user.model.js";

export const getAll = catchError(async (req, res) => {
    const results = await User.findAll(); // Select * from users
    return res.json(results);
});

export const create = catchError(async (req, res) => {
    const result = await User.create(req.body); // Insert into users values (...)
    return res.status(201).json(result);       
});

export const getOne = catchError(async (req, res) => {
    const results = await User.findByPk(req.params.id); // Select * from users where id = ? 
    if(!results) return res.sendStatus(404);      
    return res.json(results);
});

export const remove = catchError(async (req, res) => {
    const results = await User.destroy({
        where: { id: req.params.id }
    }); // Delete from users where id = ?
    if(!results) return res.sendStatus(404);      
    return res.sendStatus(204);       
});

export const update = catchError(async (req, res) => {
    const results = await User.update(req.body, {
        where: { id: req.params.id },
        returning: true
    }); // Update users set ... where id = ?
    if(results[0] === 0) return res.sendStatus(404);      
    return res.json(results[1][0]);       
});