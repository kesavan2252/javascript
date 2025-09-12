export const deliveryOptions = [
  {
    id: '1',
    deliveryDate :7,
    priceCents: 0,
  },
  { 
    id: '2',
    deliveryDate :3,
    priceCents: 499,
    }];

export function getDeliveryOption(optionId){   
    let matchingOption;
    deliveryOptions.forEach((option)=>{
        if(option.id === optionId){
            matchingOption = option;
        }
    });
    return matchingOption;
}

export function getDeliveryOptions(deliveryOptionId){
  let deliveryOption;
    
    deliveryOptions.forEach((option)=>{
        if(option.id === deliveryOptionId){
            deliveryOption = option;
        }
    });
    return deliveryOption || deliveryOptions[0];
};