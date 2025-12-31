
import dotenv from "dotenv";
dotenv.config();

console.log("ENV CHECK → DB_USER:", process.env.DB_USER);
console.log("ENV CHECK → DB_PASSWORD:", process.env.DB_PASSWORD);

console.log("DB_PASSWORD exists:", !!process.env.DB_PASSWORD);

import app from "./app.js";
import {connectDB} from './config/db.js';
import sequelize from './config/db.js';
import "./models/user.model.js";

 

const PORT  = process.env.PORT || 3000;

const startServer = async () => {
    
    try{
        await connectDB();

        await sequelize.sync({alter: false});
        console.log(' The user model is synchronized with the database ');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }catch(error){
        console.log(" server could not be started " , error.message)
    }
};
startServer();