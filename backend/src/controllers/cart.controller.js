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
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const removeItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    await cartService.removeFromCart(userId, Number(productId));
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
