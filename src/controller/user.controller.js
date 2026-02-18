const User = require('../model/user.model')
const controller = {}

controller.createUsers = async (req, res) => {
  try {
    const users = req.body; // expecting array of users

    if (!Array.isArray(users) || users.length === 0) {
      return res.status(400).json({
        status: false,
        message: "Please provide an array of users",
      });
    }

    // Remove invalid records (missing required fields)
    const validUsers = users.filter(
      (user) => user.fullName && user.email && user.phone
    );

    if (validUsers.length === 0) {
      return res.status(400).json({
        status: false,
        message: "No valid users found",
      });
    }

    // Get all emails & phones
    const emails = validUsers.map((u) => u.email);
    const phones = validUsers.map((u) => u.phone);

    // Find existing users
    const existingUsers = await User.find({
      $or: [{ email: { $in: emails } }, { phone: { $in: phones } }],
    }).select("email phone");

    const existingEmails = existingUsers.map((u) => u.email);
    const existingPhones = existingUsers.map((u) => u.phone);

    // Filter new users only
    const newUsers = validUsers.filter(
      (u) =>
        !existingEmails.includes(u.email) &&
        !existingPhones.includes(u.phone)
    );

    if (newUsers.length === 0) {
      return res.status(400).json({
        status: false,
        message: "All users already exist",
      });
    }

    const insertedUsers = await User.insertMany(newUsers);

    return res.status(201).json({
      status: true,
      message: `${insertedUsers.length} users inserted successfully`,
      skipped: validUsers.length - insertedUsers.length,
      data: insertedUsers,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
    });
  }
};


controller.getUser = async (req, res) => {
    try {
      const getAllUser = await User.find()
    if(getAllUser.length === 0){
        return res.status(404).json({status:false, message:"No user found"})
    }
        res.status(200).json({status:true, message:"User fetched successfully", data:getAllUser})
    } catch (error) {
        res.status(500).json({status:false, message:"Internal Server Error"})
    }
}

controller.getUserById = async (req, res) => {
    try {
        const {id}  = req.params
        const getUser = await User.findById(id)
        if(!getUser){
            return res.status(404).json({status:false, message:"User not found"})
        }
        res.status(200).json({status:true, message:"User fetched successfully", data:getUser})
    } catch (error) {
        res.status(500).json({status:false, message:"Internal Server Error"})
    }
}

controller.getDataByEmailOrPhone = async (req, res) => {
    try{
        const {emailOrPhone} = req.query

        if(!emailOrPhone){
            return res.status(400).json({status:false, message:"Email or phone number is required"})
        }

        const getUser = await User.findOne({$or:[{email:emailOrPhone},{phone:emailOrPhone}]})
         if(!getUser){
            return res.status(404).json({status:false, message:"User not found"})
        }
        res.status(200).json({status:true, message:"User fetched successfully", data:getUser})
    }catch(err){
        console.log(err)
        res.status(500).json({status:false, message:"Internal Server Error"})
    }
}

controller.updateUser = async (req, res) => {
    try {
        const {id} = req.params
        const {fullname,email,phone,financialDetails,accountStatus,deviceInfo} = req.body

        const updateUser = await User.findByIdAndUpdate(id,{
            fullName:fullname,
            email,
            phone,
            financialDetails,
            accountStatus,
            deviceInfo,
            updatedAt:Date.now()
        },{new:true})

        if(!updateUser){
            return res.status(404).json({status:false, message:"User not found"})
        }
        res.status(200).json({status:true, message:"User updated successfully", data:updateUser})
    } catch (error) {
        console.log(error)
        res.status(500).json({status:false, message:"Internal Server Error"})
        
    }
}

controller.deleteUser = async( req, res) => {
    try {
        const {id} = req.params
        const deleteUser = await User.findByIdAndDelete(id)
        if(!deleteUser){
            return res.status(404).json({status:false, message:"User not found"})
        }
        res.status(200).json({status:true, message:"User deleted successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).json({status:false, message:"Internal Server Error"})
    }
}
module.exports = controller
