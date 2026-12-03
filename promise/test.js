/**
 * 1. add to cart
 * 2. after 2 seconds, proceed to payment
 * 3. after 3 seconds, Order confirmation
 * 4. after 5 seconds, Receive the Bill copy
 */

var proceedToPayment = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Please visit Payment Page now !!!!");
  }, 2000);
});

var orderConfirmation = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Order has been confirmed");
  }, 7000);
});

var addToCart = new Promise((resolve, reject) => {
  resolve("Item added successfully");
});

addToCart
  .then((response) => {
    console.log(response);
    return proceedToPayment;
  })
  .then((response1) => {
    console.log(response1);
    return orderConfirmation;
  })
  .then((response2) => {
    console.log(response2);
  })
  .catch((error) => {
    console.log(error);
  });
