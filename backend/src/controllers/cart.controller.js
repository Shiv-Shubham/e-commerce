import * as cartService from "../services/cart.service.js";

export const addItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;
    const item = await cartService.addToCart(userId, productId, quantity);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const items = await cartService.getCart(userId);
    // Transform cart items to match frontend expectations
    const transformedItems = items.map(item => ({
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      name: item.product.name,
      price: item.product.price,
      product: item.product, // Keep full product for reference if needed
    }));
    res.json(transformedItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const removeItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params; // Use validated id from params
    await cartService.removeFromCart(userId, Number(id));
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const clearUserCart = async (req, res) => {
  try {
    const userId = req.user.id;
    await cartService.clearCart(userId);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
