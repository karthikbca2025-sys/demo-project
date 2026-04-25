// Product database for Cake Shop
const products = [
  {
    id: 1,
    name: 'Chocolate Cake',
    price: 450,
    image: '/images/chocolate-cake.jpg',
    description: 'Rich and delicious chocolate cake',
    category: 'Cake'
  },
  {
    id: 2,
    name: 'Vanilla Cake',
    price: 350,
    image: '/images/vanilla-cake.jpg',
    description: 'Classic vanilla flavored cake',
    category: 'Cake'
  },
  {
    id: 3,
    name: 'Strawberry Cake',
    price: 500,
    image: '/images/strawberry-cake.jpg',
    description: 'Fresh strawberry cake with cream',
    category: 'Cake'
  },
  {
    id: 4,
    name: 'Red Velvet Cake',
    price: 550,
    image: '/images/red-velvet.jpg',
    description: 'Elegant red velvet cake',
    category: 'Cake'
  },
  {
    id: 5,
    name: 'Black Forest Cake',
    price: 600,
    image: '/images/black-forest.jpg',
    description: 'Traditional black forest cake',
    category: 'Cake'
  },
  {
    id: 6,
    name: 'Carrot Cake',
    price: 400,
    image: '/images/carrot-cake.jpg',
    description: 'Moist carrot cake with cream cheese frosting',
    category: 'Cake'
  },
  {
    id: 7,
    name: 'Cheesecake',
    price: 650,
    image: '/images/cheesecake.jpg',
    description: 'Rich and creamy cheesecake',
    category: 'Cake'
  },
  {
    id: 8,
    name: 'Chocolate Cupcakes',
    price: 200,
    image: '/images/cupcakes.jpg',
    description: 'Pack of 6 chocolate cupcakes',
    category: 'Cupcakes'
  }
];

class ProductManager {
  static getAllProducts() {
    return products;
  }

  static getProductById(id) {
    return products.find(p => p.id === parseInt(id));
  }

  static getProductsByCategory(category) {
    return products.filter(p => p.category === category);
  }
}

module.exports = ProductManager;
