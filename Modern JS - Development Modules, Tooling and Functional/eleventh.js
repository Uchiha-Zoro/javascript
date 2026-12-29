// Importing Module
// import {
//   addToCart,
//   totalPrice as price,
//   totalPrice,
//   tq,
// } from './shoppingCart.js';

// console.log('Importing Module');
// // console.log(shippingCost);

// addToCart('bread', 5);

// // console.log(totalPrice, totalQuantity);
// console.log(price, tq);

console.log('Importing Module');

// import * as ShoppingCart from './shoppingCart.js';
// ShoppingCart.addToCart('bread', 6);

// import add, {
//   addToCart,
//   totalPrice as price,
//   totalPrice,
//   tq,
// } from './shoppingCart.js';

// add('pizza', 2);
// console.log(price);

import add, { cart } from './shoppingCart.js';
add('pizza', 3);
add('bread', 6);
add('apples', 5);

console.log(cart);
