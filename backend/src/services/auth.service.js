import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/db.js';
import {ENV} from '../config/env.js';


export const registerUser = async({name,email,password})=>{
    const existingUser = await prisma.user.findUnique({where :{email}});
    if(existingUser){
        throw new Error("User already exist");
    }

    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = await prisma.user.create({
        data : {name ,email,password :hashedPassword},
    });
    return newUser;
};

export const loginUser = async({email,password})=>{
    const user = await prisma.user.findUnique({where :{email}});
    if(!user){
        throw new Error("User not registered");
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        throw new Error("Invalid Credentials");
    }
    const token = jwt.sign(
        {
            id : user.id,
            email : user.email,
            role : user.role
        },
        ENV.JWT_SECRET,
        {expiresIn : ENV.JWT_EXPIRES_IN}
    )
    return {user,token};
}