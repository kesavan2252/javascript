import { addToCart, cart, loadFromCart } from '../../data/cart.js';



describe('test Suite : add to cart ', ()=>{
    it('add on existing product to cart ',()=>{
        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake( () =>{
            return JSON.stringify([{
                productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity : 1,
                deliveryOptionId : '1'
         
            }]);
        });
        loadFromCart();


        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(2);

    });

    it('add a new product to cart', ()=>{
        //for setItem we test that how many times it is called 
        spyOn(localStorage, 'setItem');
        
        //create a fake call for the local storage using that fake call we can test the add to cart function
        spyOn(localStorage, 'getItem').and.callFake( () =>{
            return JSON.stringify([]);
        });

        //console.log(localStorage.getItem('cart'));
        loadFromCart();

        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);
        
    });

});