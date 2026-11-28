const ProductModel = require('../model/productModel');

const getAllProducts = async (req,res)=>{

    try{
        const products = await ProductModel.find();

        if(!products || products.length === 0){
            return res.status(404).json({
                success:false,
                message: "No Product found in The Database"
            })
        }
        res.status(200).json(products);
    }
    catch(err){
        res.status(500).json({success:false, message:err.message});//500 Internal Server Error
    }   
}


const createProduct = async (req,res)=>{
     try{
        const {name,price,description,category}= req.body;
        const newProduct = new ProductModel({name,price,description,category});
        await newProduct.save();
        res.send({
            success:true,
            message:"Product created successfully",
            data:newProduct
        })
    }catch(err){
        res.status(500).json({success:false,
             message:err.message});
    }
}


const updateProduct = async (req,res)=>{
     try{
        const {id}= req.params;
        const {name,price,description,category}= req.body;
        const newProduct = await ProductModel.findByIdAndUpdate(id, {name,price,description,category}, {new:true});
        res.send({
            success:true,
            message:"Product updated successfully",
            data:newProduct
        })
    }catch(err){
        res.status(500).json({success:false,
             message:err.message});
    }
}


const deleteProduct = async (req,res)=>{
    try{
        const {id} = req.params;
        const deletedProduct = await ProductModel.findByIdAndDelete(id);
        if(!deletedProduct){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Product deleted successfully"
        })
    }catch(err){
        res.status(500).json({success:false,
             message:err.message});
    }
}


module.exports = {getAllProducts,createProduct,updateProduct,deleteProduct};