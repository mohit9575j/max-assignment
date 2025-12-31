import { getUsersService } from "../services/user.service.js";
import { deleteUserService } from "../services/user.service.js";
import { getMyProfileService } from "../services/user.service.js";
import { updateMyProfileService } from "../services/user.service.js";


export const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const data = await getUsersService({
      page: Number(page),
      limit: Number(limit),
      search,
    });

    return res.json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const message = await deleteUserService(id);

    return res.json({
      message,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};
 
export const getMyProfile = async (req, res) => {
  try {
    const user = await getMyProfileService(req.user.id);
    return res.json({ user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const updateMyProfile = async (req, res) => {
  try {
    const updatedUser = await updateMyProfileService(req.user.id, {
      name: req.body.name,
      profileImage: req.file
        ? `/uploads/${req.file.filename}`
        : undefined,
    });

    return res.json({
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
