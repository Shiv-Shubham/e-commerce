import prisma from "../config/db.js";

export const createCategory = async(name)=>{
    return prisma.category.create({data : {name}});
};

export const getAllCategories = async()=>{
    return prisma.category.findMany({include : {products :true}});
};

export const updateCategory = async(id,name)=>{
   return prisma.category.update({ 
    where: { id: Number(id) }
    , data: { name } 
      });
};

export const deleteCategory = async(id)=>{
    return prisma.category.delete({where : {id : Number(id)}});
};