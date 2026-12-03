import Stripe from 'stripe';
import config from '../config.js';

const stripeClient = new Stripe(config.secret_key_stripe);

//Testing

/* stripeClient.products.create({
    name: 'Starter Subscription',
    description: '$12/Month subscription',
}).then(product => {
    stripeClient.prices.create({
        unit_amount: 1200,
        currency: 'usd',
        recurring: {
            interval: 'month',
        },
        product: product.id,
    }).then(price => {
        console.log('Success! Here is your starter subscription product id: ' + product.id);
        console.log('Success! Here is your starter subscription price id: ' + price.id);
    });
}); */

//Testing

function createProductforPayment(productList) {
    isSuccess = false;
    if (Array.isArray(productList)) {
        for (const product of productList) {
            stripeClient.products.create({
                name: product.name,
                description: product.description,
                images: [product.image]
            })
            .then(product => {
                console.log('Success! Here is your product id: ' + product.id + 'with name: ' + product.name);
                isSuccess = true
                return isSuccess;
            })
            .catch(error => {
                console.error('Error creating product with name: ' + product.name + ' - ' + error.message);
                isSuccess = false
                return isSuccess;
            })
        }
    }
    return isSuccess;
}

function createPriceforPayment(priceList) {
    isSuccess = false;
    if (Array.isArray(priceList)) {
        for (const price of priceList) {
            stripeClient.prices.create({
                unit_amount: price.priceFormatted,
                currency: price.currency,
                recurring: price.recurring,
                product: price.productId
            })
            .then(price => {
                console.log('Success! Here is your price id: ' + price.id);
                isSuccess = true
                return isSuccess;
            })
            .catch(error => {
                console.error('Error creating price:', error);
                isSuccess = false
                return isSuccess;
            })
        }
    }
    return isSuccess;
}