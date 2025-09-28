import React, { useState } from 'react';
import axios from 'axios';

const Payment = ({ items }) => {
    const [clientSecret, setClientSecret] = useState('');
    const [error, setError] = useState(null);

    const handlePayment = async () => {
        try {
            const response = await axios.post('http://localhost:5000/create-payment-intent', { items });
            setClientSecret(response.data.clientSecret);
        } catch (error) {
            console.error('Error creating payment intent:', error);
            setError('Could not initiate payment');
        }
    };

    const handleStripePayment = async () => {
        // Implement the Stripe payment logic using the clientSecret
        // This is usually where you would integrate with Stripe.js or Stripe Elements
        console.log('Payment successful!'); // For demonstration purposes
    };

    return (
        <div>
            <h2>Payment</h2>
            {error && <div className="error">{error}</div>}
            <button onClick={handlePayment}>Pay Now</button>
            {clientSecret && (
                <div>
                    <p>Payment Intent Created. Client Secret: {clientSecret}</p>
                    <button onClick={handleStripePayment}>Confirm Payment</button>
                </div>
            )}
        </div>
    );
};

export default Payment;
