export let cart;

loadFromCart();

export function loadFromCart(){
  cart =  JSON.parse(localStorage.getItem('cart'));


if (!cart){

   cart =[{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity: 2,
    deliveryOptionId:'1'
   },{
    productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d' ,
    quantity: 1,
    deliveryOptionId :'2'
    }];
};
};


function saveToCart(){
    localStorage.setItem('cart',JSON.stringify(cart));
};


export function calculateCartQuantity(){
  let cartQuantity = 0 ;
             
  cart.forEach((item)=>{
              cartQuantity += item.quantity;
            });
            document.querySelector('.js-cart-quantity')
                .innerHTML = cartQuantity || ' ';
        // console.log(cartQuantity); 
};


export function addToCart(productId){
  let matchingcartItem;
            cart.forEach((cartItem)=>{
            if(productId === cartItem.productId) {
                matchingcartItem = cartItem;
            }
            });

            if(matchingcartItem){
                matchingcartItem.quantity +=1;
            } else{
                cart.push({
                productId: productId,
                quantity: 1,
                deliveryOptionId: '1',
              })
            }
    //        console.log(cart);
        saveToCart();
};

export function removeFromCart(productId){
    const newCart = [];
    cart.forEach((cartItem) => {
        if (productId !== cartItem.productId) {
            newCart.push(cartItem);
        }
    });
    
    cart = newCart;
  saveToCart();
};

export function updateQuantity(productId, newQuantity) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    matchingItem.quantity = newQuantity;
    saveToCart();
  } else {
    console.warn(`updateQuantity: No item found in cart with productId ${productId}`);
  }
}


export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;
  saveToCart();
}

export function loadCart(fun){
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load',() =>{
    console.log(xhr.response);
      fun();
    console.log('Cart loaded from backend');
  });


  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
  xhr.response;

}