import Product from '../models/Product.js';

// @desc    Listar produtos (cardápio)
// @route   GET /api/products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao buscar produtos', error: err?.message });
  }
};

// @desc    Criar produto (admin)
// @route   POST /api/products
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, imageUrl, category } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({ message: 'name e price são obrigatórios' });
    }

    const product = await Product.create({
      name,
      description,
      price,
      imageUrl,
      category,
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: 'Erro ao criar produto', error: err?.message });
  }
};

