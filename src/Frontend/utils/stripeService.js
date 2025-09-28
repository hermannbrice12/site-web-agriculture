// frontend/src/utils/stripeService.js
import axios from 'axios';

export const createPaymentIntent = async (items) => {
    try {
        const response = await axios.post('http://localhost:5000/create-payment-intent', { items });
        return response.data.clientSecret;
    } catch (error) {
        console.error("Failed to create payment intent:", error);
        return null;
    }
};
