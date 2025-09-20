import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {cart} from '../data/cart.js';
import {products} from '../data/products.js';

//const today = dayjs();
//const deliveryDate = today.add(5,'days');
//const dateString = deliveryDate.format('dddd, MMMM D');


const today = dayjs();
//const date = today.format('dddd, MMMM D');
//console.log(date);
const date = today.add(1,'month');
console.log(today.format('M, D'));
console.log(date.format('M, D'));

let productHTML = ' ';
products.forEach((products)=>{
    productHTML += `
    <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${products.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${products.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${products.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${products.rating.count}
            </div>
          </div>

          <div class="product-price">
           Rs.${(products.priceCents/10).toFixed(2)}
          </div>

          <div class="product-quantity-container js-quantity-selector-${products.id}">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id ="${products.id}">
            Add to Cart
          </button>
        </div>
    `; 
});
// Render the generated product HTML into the product list container
document.querySelector('.js-product-list').innerHTML = productHTML;

// What you missed:
// 1. You tried to select the quantity selector for each product before the HTML was rendered, so it wouldn't work.
// 2. You need to get the selected quantity from the dropdown when the "Add to Cart" button is clicked, not before.

// The correct approach is to update the event listener for the "Add to Cart" button to read the selected quantity from the corresponding dropdown when the button is clicked.
// See the updated event listener below:

document.querySelectorAll('.js-add-to-cart')
  .forEach((button)=>{
    button.addEventListener('click',()=>{
      const productId = button.dataset.productId;
      // Select the quantity selector for the current product
      const quantitySelector = document.querySelector(`.js-quantity-selector-${productId} select`);
      // Get the selected quantity as a number
      const selectedQuantity = Number(quantitySelector.value);

      // Show the "Added" text by setting opacity to 1 using classList.add
      // Select the "Added" element related to this product
      const productContainer = button.closest('.product-container');
      const addedToCartElement = productContainer.querySelector('.added-to-cart');
      // Show the "Added" text by adding a class or changing style
      addedToCartElement.style.opacity = '1';
      // Optionally, hide it again after a short delay
      setTimeout(() => {
        addedToCartElement.style.opacity = '0';
      }, 2000);
      
      let matchingItem;
      cart.forEach((item)=>{
        if(productId === item.productId) {
          matchingItem = item;
        }
      });

      if(matchingItem){
        // Add the selected quantity to the existing quantity
        matchingItem.quantity += selectedQuantity;
      } else{
        // Add a new item with the selected quantity
        cart.push({
          productId: productId,
          quantity: selectedQuantity,
        });
      }
      // console.log(cart);
      // console.log(selectedQuantity);
      // Update the cart quantity display
      let cartQuantity =  0;
      cart.forEach((item)=>{
        cartQuantity += item.quantity;
      });
      document.querySelector('.js-cart-quantity')
        .innerHTML = cartQuantity;
      //console.log(cartQuantity); 
    });
  });



    