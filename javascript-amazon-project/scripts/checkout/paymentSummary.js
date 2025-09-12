import {cart} from "../../data/cart.js";
import {getProduct} from "../../data/products.js";
import { getDeliveryOptions } from "../utils/deliveryOptions.js";
import { formatCurrency } from "../utils/money.js";


export function paymentSummary(){
    let productPriceCents = 0;
    let ShippingPriceCents = 0;

    cart.forEach((cartItem)=>{
        const product = getProduct(cartItem.productId);
        productPriceCents += product.priceCents * cartItem.quantity;

        const deliveryOption = getDeliveryOptions(cartItem.deliveryOptionId);
        ShippingPriceCents += deliveryOption.priceCents;
    });
    // console.log(productPriceCents);
    // console.log(ShippingPriceCents);

    const totalBeforeTaxCents = productPriceCents + ShippingPriceCents;
    const estimatedtaxCents = totalBeforeTaxCents * 0.1;
    const orderTotalCents = totalBeforeTaxCents + estimatedtaxCents;

    const paymentSummaryHTML = `
    <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (3):</div>
            <div class="payment-summary-money">$${formatCurrency(productPriceCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatCurrency(ShippingPriceCents)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(estimatedtaxCents)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(orderTotalCents)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
    
    `;

    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;
};


