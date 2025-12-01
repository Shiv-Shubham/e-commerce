import * as productService from "../services/product.service.js";
import prisma from "../config/db.js";
import cloudinary from "../config/cloudinary.js";

export const create = async (req, res) => {
  try {
    const { name, description, price, categoryId, stock } = req.body;

    let imagesData = [];

   
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploadResult = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "ecommerce_products" },
            (err, result) => {
              if (err) reject(err);
              else resolve(result);
            }
          );

          stream.end(file.buffer);
        });

        imagesData.push({
          url: uploadResult.secure_url,
          publicId: uploadResult.public_id,
        });
      }
    }

    
    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: Number(price),
        stock: Number(stock) || 0,
        category: {
      connect: { id: Number(categoryId) }
    },


        ProductImage: {
          create: imagesData,
        },
      },
      include: {
        ProductImage: true,
      }
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create product", error });
  }
};


export const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const { category, sort, minPrice, maxPrice } = req.query;

    let where = {};
    if (category) {
      where.categoryId = Number(category);
    }
    if (minPrice || maxPrice) {
      where.price = {
        gte: minPrice ? Number(minPrice) : undefined,
        lte: maxPrice ? Number(maxPrice) : undefined,
      };
    }
    let orderBy = {};
    if (sort === "price_asc") orderBy.price = "asc";
    if (sort === "price_desc") orderBy.price = "desc";
    if (sort === "newest") orderBy.createdAt = "desc";

    const products = await prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        ProductImage: true,
        category: true,
      },
    });

    const total = await prisma.product.count({ where });

    return res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      products,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching products", error: err.message });
  }
};

export const getOne = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
      include: {
        ProductImage: true,
        category: true,
      },
    });

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Error fetching product", error: err.message });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, categoryId, stock } = req.body;
    
    let imagesData = [];
    
    // Handle new image uploads
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploadResult = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "ecommerce_products" },
            (err, result) => {
              if (err) reject(err);
              else resolve(result);
            }
          );
          stream.end(file.buffer);
        });
        
        imagesData.push({
          url: uploadResult.secure_url,
          publicId: uploadResult.public_id,
        });
      }
    }
    
    const updateData = {};
    if (name) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (price) updateData.price = Number(price);
    if (stock !== undefined) updateData.stock = Number(stock);
    if (categoryId) updateData.categoryId = Number(categoryId);
    
    // Update product with new images if any
    const product = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        ...updateData,
        ...(imagesData.length > 0 && {
          ProductImage: {
            deleteMany: {},
            create: imagesData,
          },
        }),
      },
      include: {
        ProductImage: true,
        category: true,
      },
    });
    
    res.status(200).json({ message: "Product updated successfully", product });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get product images before deletion to clean up Cloudinary
    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
      include: { ProductImage: true },
    });
    
    // Delete images from Cloudinary
    if (product && product.ProductImage) {
      for (const image of product.ProductImage) {
        try {
          await cloudinary.uploader.destroy(image.publicId);
        } catch (err) {
          console.error(`Failed to delete image ${image.publicId} from Cloudinary:`, err);
          // Continue even if Cloudinary deletion fails
        }
      }
    }
    
    // Delete the product (this will cascade delete related records via service)
    await productService.deleteProduct(id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};