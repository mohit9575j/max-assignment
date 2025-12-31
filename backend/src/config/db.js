import dotenv from "dotenv";
dotenv.config();
import {Sequelize} from 'sequelize';


const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        logging: false,
    }
);

export const connectDB = async ()=> {
    try{
        await sequelize.authenticate();
        console.log("The assignment database is now connected successfully ");
    }catch(error){
        console.log("mysql connection failed ", error.message);
        process.exit(1);
        }

    }

    export default sequelize;