import { cart,
  removeFromCart,
  calculateCartQuantity,
  updateQuantity ,
  updateDeliveryOption} from '../data/cart.js';
import { products  } from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {delieveryOptions} from './utils/delieveryOptions.js';


function renderOrderSummary(){
let SummaryCartHTML = ' ';

calculateCartQuantity();




cart.forEach((cartItem)=>{

    const productId = cartItem.productId;
    
    let matchingProduct;

    products.forEach((product)=>{
        if(product.id === productId){
            matchingProduct = product;
            //console.log(matchingProduct);
        }

});

const delieveryOptionId = cartItem.deliveryOptionId;

let delieveryOption;

delieveryOptions.forEach((option)=>{
  if(option.id === delieveryOptionId){
    delieveryOption = option;
  }
});
//console.log(matchingDelieveryOption);

const today = dayjs();
const deliveryDate = today.add(delieveryOption.deliveryDate,'days');
const dateString = deliveryDate.format('dddd, MMMM D');



   SummaryCartHTML+= `
    <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: ${dateString}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $.${formatCurrency(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary js-update-link" data-link-id = "${matchingProduct.id}">
                    Update
                  </span>
                  <input class="quantity-input js-quantity-input-${matchingProduct.id}">
                 <span class="save-quantity-link link-primary js-save-link"
                    data-product-id="${matchingProduct.id}">
                    Save
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link" data-link-id = "${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOperationHTML(matchingProduct, cartItem)}
              </div>
            </div>
          </div>
    `;
});


function deliveryOperationHTML(matchingProduct, cartItem){
  let html = ' ';
    delieveryOptions.forEach((delieveryOption)=>{
      const today = dayjs();
      const deliveryDate = today.add(delieveryOption.deliveryDate,'days');
      const dateString = deliveryDate.format('dddd, MMMM D');
      const priceString = delieveryOption.priceCents === 0 ? 'FREE Shipping' : `$${formatCurrency(delieveryOption.priceCents)}`;
      const ischecked = delieveryOption.id === cartItem.deliveryOptionId ;
      html+= `
        <div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${delieveryOption.id}">
          <input type="radio" 
            ${ischecked ? 'checked' : ''}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} - Shipping
            </div>
          </div>
        </div>
      `
    });
    return html;
  };

document.querySelector('.js-order-summary').innerHTML = SummaryCartHTML ;


document.querySelectorAll('.js-delete-link')
.forEach((link)=>{
    link.addEventListener('click',()=>{
        const productId = link.dataset.linkId;
        removeFromCart(productId);
       const container =  document.querySelector(`
            .js-cart-item-container-${productId}
            `
        );
        container.remove();
        //console.log(container);
    });
});


document.querySelectorAll('.js-update-link')
  .forEach((link)=>{
    link.addEventListener('click',()=>{
      const productId = link.dataset.linkId;
      //console.log(productId);
      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.classList.add('is-editing-quantity');
    })

  });

  document.querySelectorAll('.js-save-link')
  .forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;

     
      

      const quantityInput = document.querySelector(
        `.js-quantity-input-${productId}`
      );
      const newQuantity = Number(quantityInput.value);
      if (newQuantity < 0 || newQuantity >= 1000) {
        alert('Quantity must be at least 0 and less than 1000');
        return;
      }
      updateQuantity(productId, newQuantity);



      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.classList.remove('is-editing-quantity');
        const quantityLabel = document.querySelector(
        `.js-quantity-label-${productId}`
      );
      quantityLabel.innerHTML = newQuantity;

      
    });
  });

// const today = dayjs();
// const deliveryDate = today.add(7,'days');
// console.log(deliveryDate.format('dddd, MMMM D'));

document.querySelectorAll('.js-delivery-option')
  .forEach((element)=>{
    element.addEventListener('click',()=>{
      const { productId, deliveryOptionId} = element.dataset;
      console.log(productId, deliveryOptionId);
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
    });
});
}

renderOrderSummary();