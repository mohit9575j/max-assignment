import User from "../models/user.model.js";
import redis from "../config/redis.js";
import { Op } from "sequelize";

const USERS_CACHE_KEY = (page, limit, search) =>
  `users:page=${page}:limit=${limit}:search=${search || ""}`;

export const getUsersService = async ({ page = 1, limit = 10, search = "" }) => {
  const offset = (page - 1) * limit;
  const cacheKey = USERS_CACHE_KEY(page, limit, search);

   
  const cached = await redis.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }

 
  const where = search
    ? {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
        ],
      }
    : {};

  const { rows, count } = await User.findAndCountAll({
    where,
    attributes: { exclude: ["password"] },
    limit,
    offset,
    order: [["createdAt", "DESC"]],
  });

  const result = {
    users: rows,
    pagination: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    },
  };

   
  await redis.set(cacheKey, JSON.stringify(result), "EX", 60);

  return result;
};

 
export const invalidateUsersCache = async () => {
  const keys = await redis.keys("users:*");
  if (keys.length) await redis.del(keys);
};



export const deleteUserService = async (userId) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error("User not found");
  }

  await user.destroy();           
  await invalidateUsersCache(); 

  return "User deleted successfully";
};



export const getMyProfileService = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ["password"] },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};


export const updateMyProfileService = async (userId, data) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  await user.update(data);

  await invalidateUsersCache(); 

  user.password = undefined;
  return user;
};
