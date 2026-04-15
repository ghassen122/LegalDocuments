const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const validator=require("validator");
const userModel =require("../models/userModel");

const createToken =  (id) => {
    return jwt.sign({id},process.env.JWT_SECRET);

}
const loginUser = async (req,res) => {
    const {email, password} = req.body;
    try{
        const user = await userModel.findOne({email})

        if(!user){
            return res.json({success:false,message: "User does not exist"})
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.json({success:false,message: "Invalid credentials"})
        }

        const token = createToken(user._id)
        res.json({success:true,message: " you are logged in",token})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}
const registerUser = async (req,res) => {
    const {name,email,password}=req.body;
    try{
        const User = await userModel.findOne({ email })
    if(User){
        return res.json({success:false,message:"user alrezdy exists"});
    }
    if(!validator.isEmail(email))
    {
        return res.json({success:false,message:"please enter a valid mail"})
    }
     if(password.length<8)
    {
        return res.json({success:false,message:" please entrer a strong passsword"})
    }
     salt=await bcrypt.genSalt(10);
     hashedPassword= await bcrypt.hash(password,salt);
       const newUser = new userModel({name, email, password: hashedPassword})
        const user = await newUser.save()
        const token = createToken(user._id)
        res.json({success:true,message: "user registred",token})

    } catch(error){
        console.log(error);
        res.json({success:false,message:"Error"})
    }

}

module.exports= {loginUser, registerUser};


