import React, { useState, useEffect } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { createPaymentIntent } from '../utils/stripeService';

const CheckoutForm = ({ cartItems }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [clientSecret, setClientSecret] = useState(null);

    useEffect(() => {
        const fetchPaymentIntent = async () => {
            const clientSecret = await createPaymentIntent(cartItems);
            setClientSecret(clientSecret);
        };

        fetchPaymentIntent();
    }, [cartItems]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements || !clientSecret) return;

        const cardElement = elements.getElement(CardElement);
        const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: cardElement,
            },
        });

        if (error) {
            console.error("Payment failed:", error.message);
        } else if (paymentIntent.status === 'succeeded') {
            console.log("Payment successful!");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <CardElement />
            <button type="submit" disabled={!stripe}>Pay</button>
        </form>
    );
};

export default CheckoutForm;
