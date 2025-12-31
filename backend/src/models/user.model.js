import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    profileImage: {
      type: DataTypes.STRING,  
      allowNull: true,
    },

    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user",
    },

    isEmailVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    resetPasswordToken: {
  type: DataTypes.STRING,
  allowNull: true,
},

resetPasswordExpires: {
  type: DataTypes.DATE,
  allowNull: true,
},
emailVerificationToken: {
  type: DataTypes.STRING,
  allowNull: true,
},

emailVerificationExpires: {
  type: DataTypes.DATE,
  allowNull: true,
},

provider: {
  type: DataTypes.ENUM("local", "google"),
  defaultValue: "local",
},

googleId: {
  type: DataTypes.STRING,
  allowNull: true,
},
password: {
  type: DataTypes.STRING,
  allowNull: true,    
},
  },
  {
    tableName: "users",
    timestamps: true, 
  }
);

export default User;
