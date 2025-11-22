import * as categoryService from '../services/category.service.js'

export const create = async(req,res)=>{
    try{
        const {name} = req.body;
        const category = await categoryService.createCategory(name);
        res.status(201).json(category)
    }catch(error){
        res.status(404).json({error : error.message});
    }
}
export const getAll =async(req,res)=>{
    try{
        const categories = await categoryService.getAllCategories();
        res.status(200).json(categories);
    }catch(error){
        res.status(404).json({error : error.message});
    }
}
export const update = async(req,res)=>{
    try{
        const {id} = req.params;
        const {name} = req.body;
        const updateCategory = await categoryService.updateCategory(id,name);
        res.status(200).json(updateCategory);
    }catch(error){
        res.status(404).json({error : error.message})
    }
}
export const remove = async(req,res)=>{
   try{
    const {id} = req.params;
    const remove = await categoryService.deleteCategory(id);
    res.status(200).json(remove);
   }
   catch(error){
    res.status(404).json({error : error.message});
   }
}