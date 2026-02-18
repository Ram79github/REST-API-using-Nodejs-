const express= require("express");
const {handlegetAllUsers,
    handlegetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser,
} = require("../controllers/user");

const router = express.Router();



router.route("/").get( handlegetAllUsers).post(handleCreateNewUser);

router
.route("/:id")
.get(handlegetUserById)
.patch(handleUpdateUserById)
.delete(handleDeleteUserById);



module.exports=router;