import * as authService from "../services/auth.service.js";

export const register = async(req,res)=>{
    try{
        const {name,email,password} = req.body;
      //  console.log(req.body);
        const user = await authService.registerUser({name,email,password});
        res.status(201).json({message : "User registered",user});

    }catch(error){
        res.status(400).json({error : error.message});
    }

};

export const login = async(req,res)=>{
    try{
    const {email,password}= req.body;
    const {user,token} = await authService.loginUser({email,password});
    res.status(200).json({message: "User login sucessfully",user,token});
    }catch(error){
        res.status(400).json({error : error.message});
    }
};