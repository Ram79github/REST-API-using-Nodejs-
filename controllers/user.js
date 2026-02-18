const User = require('../models/user');

async function handlegetAllUsers(req,res) {
     const allDbUsers= await User.find({});
   return res.json(allDbUsers);
    
}

async function handlegetUserById(req,res){
    const user=await User.findById(req.params.id);
    if(!user)return res.status(404).json({error:"user not found"})
    return res.json(user);
}

async function handleUpdateUserById(req,res){

// Edit user with id
    await User.findByIdAndUpdate(req.params.id,{lastName:"updated"});
    console.log("user updated");
    return res.json({ status: "Success"});
}

async function handleDeleteUserById(req,res){
    // Delete user from mock data using id
    await User.findByIdAndDelete(req.params.id)
    console.log("user deleted");     
   return res.json({ status: "success"});
}

async function handleCreateNewUser(req,res){
    // TODO :create new user
    const body = req.body;
    if(
        !body ||
        !body.first_name ||
        !body.last_name ||
        !body.email ||
        !body.gender ||
        !body.job_title
    ){
        return res.status(400).json({msg:"All field are req..."})
    }
    
    const result= await User.create({
        firstName:body.first_name ,
        lastName:body.last_name,
        email:body.email,
        gender:body.gender,
        jobTitle:body.job_title,
    });
    console.log(result);
  return res.status(201).json({msg:"success", id:result._id});
}


module.exports={handlegetAllUsers
    ,handlegetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser
};