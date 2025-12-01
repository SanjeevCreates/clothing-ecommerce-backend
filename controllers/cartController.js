const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private/Public (with session)
exports.getCart = async (req, res, next) => {
  try {
    let cart;

    if (req.user) {
      // Logged in user
      cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    } else {
      // Guest user - using session ID from header
      const sessionId = req.headers['x-session-id'];
      if (sessionId) {
        cart = await Cart.findOne({ sessionId }).populate('items.product');
      }
    }

    if (!cart) {
      return res.status(200).json({
        success: true,
        data: {
          items: [],
          totalPrice: 0
        }
      });
    }

    res.status(200).json({
      success: true,
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private/Public (with session)
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity, size } = req.body;

    // Validate product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Check if size is available
    if (!product.sizes.includes(size)) {
      return res.status(400).json({
        success: false,
        error: 'Size not available for this product'
      });
    }

    let cart;

    if (req.user) {
      // Logged in user
      cart = await Cart.findOne({ user: req.user.id });

      if (!cart) {
        cart = new Cart({
          user: req.user.id,
          items: []
        });
      }
    } else {
      // Guest user
      const sessionId = req.headers['x-session-id'] || `guest_${Date.now()}`;
      cart = await Cart.findOne({ sessionId });

      if (!cart) {
        cart = new Cart({
          sessionId,
          items: []
        });
      }
    }

    // Check if item already exists in cart with same size
    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === productId && item.size === size
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity,
        size,
        price: product.price
      });
    }

    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      data: cart,
      sessionId: cart.sessionId // Return session ID for guest users
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
// @access  Private/Public (with session)
exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const { itemId } = req.params;

    let cart;

    if (req.user) {
      cart = await Cart.findOne({ user: req.user.id });
    } else {
      const sessionId = req.headers['x-session-id'];
      cart = await Cart.findOne({ sessionId });
    }

    if (!cart) {
      return res.status(404).json({
        success: false,
        error: 'Cart not found'
      });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Item not found in cart'
      });
    }

    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      item.deleteOne();
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private/Public (with session)
exports.removeFromCart = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    let cart;

    if (req.user) {
      cart = await Cart.findOne({ user: req.user.id });
    } else {
      const sessionId = req.headers['x-session-id'];
      cart = await Cart.findOne({ sessionId });
    }

    if (!cart) {
      return res.status(404).json({
        success: false,
        error: 'Cart not found'
      });
    }

    cart.items.id(itemId).deleteOne();
    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private/Public (with session)
exports.clearCart = async (req, res, next) => {
  try {
    let cart;

    if (req.user) {
      cart = await Cart.findOne({ user: req.user.id });
    } else {
      const sessionId = req.headers['x-session-id'];
      cart = await Cart.findOne({ sessionId });
    }

    if (!cart) {
      return res.status(404).json({
        success: false,
        error: 'Cart not found'
      });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({
      success: true,
      data: cart
    });
  } catch (error) {
    next(error);
  }
};