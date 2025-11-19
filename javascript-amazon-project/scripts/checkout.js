import { renderOrderSummary } from "./checkout/orderSummary.js";
import { paymentSummary } from "./checkout/paymentSummary.js";
import {loadProductsFetch} from '../data/products.js';
import { loadCart } from "../data/cart.js";
// import '../data/cart-oop.js';
//import '../data/cart-class.js';
// import '../data/backend-pratice.js';

// now we learn about the async await syntax 
async function loadpage(){

    try{

        await loadProductsFetch();  //it waits for the promise to resolve
    
        await new Promise((resolve) =>{
            loadCart(() =>{
                resolve();
            })
        });
    } catch(error){
        console.error('Error loading page data:', error);
    }

    renderOrderSummary();
    paymentSummary();

}

loadpage();

/*

//we use promise all to run the multiple promises in parallel
Promise.all([
    loadProductsFetch(),
   new Promise((resolve) =>{
        loadCart(() =>{
            resolve();
        })
    })
]).then(() =>{
    renderOrderSummary();
    paymentSummary();
});

*/

/*
new Promise((resolve) =>{
    loadProducts(() =>{
     resolve();
    });
}).then(() => {
    return new Promise((resolve) =>{
        loadCart(() =>{
            resolve();
        })
    });
}).then(() =>{
    renderOrderSummary();
    paymentSummary();

});
*/

/*
loadProducts(() =>{
    loadCart(() =>{
    renderOrderSummary();
    paymentSummary();
    });
});
//this is leads to the nested callback hell so we use promise and resolve above for to load the cart after loading the products
*/