const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '../data/products.json');

function getProducts() {
  const data = fs.readFileSync(productsPath, 'utf8');
  return JSON.parse(data).products;
}

function saveProducts(products) {
  const data = JSON.stringify({ products }, null, 2);
  fs.writeFileSync(productsPath, data, 'utf8');
}

function updateStock(productId, quantity) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  
  if (product) {
    product.stock -= quantity;
    if (product.stock < 0) product.stock = 0;
    saveProducts(products);
    return true;
  }
  return false;
}

function getProductById(productId) {
  const products = getProducts();
  return products.find(p => p.id === productId);
}

module.exports = {
  getProducts,
  saveProducts,
  updateStock,
  getProductById
};
