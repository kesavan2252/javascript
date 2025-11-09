function Cart(localStorageKey){
   const cart = {
          cartItems : undefined,

          loadFromCart(){
        this.cartItems =  JSON.parse(localStorage.getItem(localStorageKey));


        if (!this.cartItems){

          this.cartItems =[{
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId:'1'
          },{
          productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d' ,
          quantity: 1,
          deliveryOptionId :'2',
          }];
        }
        },
        saveToCart(){
          localStorage.setItem(localStorageKey,JSON.stringify(cart));
        },

        calculateCartQuantity(){
        let cartQuantity = 0 ;
                    
        this.cartItems.forEach((item)=>{
                    cartQuantity += item.quantity;
                  });
                  document.querySelector('.js-cart-quantity')
                      .innerHTML = cartQuantity || ' ';
                console.log(cartQuantity); 
        },


        addToCart(productId){
        let matchingcartItem;
                  this.cartItems.forEach((cartItem)=>{
                  if(productId === cartItem.productId) {
                      matchingcartItem = cartItem;
                  }
                  });

                  if(matchingcartItem){
                      matchingcartItem.quantity +=1;
                  } else{
                      this.cartItems.push({
                      productId: productId,
                      quantity: 1,
                      deliveryOptionId: '1',
                    })
                  }
          //        console.log(cart);
              this.saveToCart();
        },

          removeFromCart(productId){
          const newCart = [];
          this.cartItems.forEach((cartItem) => {
              if (productId !== cartItem.productId) {
                  newCart.push(cartItem);
              }
          });
          
          cart = newCart;
        this.saveToCart();
        },

        updateQuantity(productId, newQuantity) {
        let matchingItem;

        this.cartItems.forEach((cartItem) => {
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
        },
        updateDeliveryOption(productId, deliveryOptionId) {
        let matchingItem;

        cart.forEach((cartItem) => {
          if (productId === cartItem.productId) {
            matchingItem = cartItem;
          }
        });

        matchingItem.deliveryOptionId = deliveryOptionId;
        saveToCart();
        }
          };
    return cart;
};
//in the beging we get from `cart-oop` but later we change to `cart` only now change that as parameter
const cart = Cart('cart-oop');
const businesscart = Cart('business-oop');
//use the cart object to load the cart from local storage
cart.loadFromCart();

businesscart.loadFromCart();

// cart.addToCart('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');

// console.log(cart);
//instead of creating another cart from copy paste the above we need to create a function for this generate new cart for each user type
//so we delete this and create a function above 
