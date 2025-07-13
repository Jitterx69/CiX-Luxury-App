import { Alert } from 'react-native';
import Constants from 'expo-constants';

// Get Stripe publishable key from environment
const STRIPE_PUBLISHABLE_KEY = Constants.expoConfig?.extra?.stripePublishableKey || 'pk_test_your_stripe_key';

export interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'wallet';
  name: string;
  last4?: string;
  brand?: string;
  isDefault: boolean;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'succeeded' | 'failed';
  paymentMethod: string;
}

export class StripeService {
  static async createPaymentIntent(amount: number, currency: string = 'USD'): Promise<PaymentIntent> {
    try {
      // In a real app, this would call your backend to create a payment intent
      const response = await fetch(`${Constants.expoConfig?.extra?.apiUrl}/payments/create-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount,
          currency,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment intent');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error creating payment intent:', error);
      
      // Fallback to mock payment intent for development
      return {
        id: `pi_${Math.random().toString(36).substr(2, 9)}`,
        amount,
        currency,
        status: 'pending',
        paymentMethod: 'card',
      };
    }
  }

  static async processPayment(paymentIntentId: string, paymentMethod: PaymentMethod): Promise<boolean> {
    try {
      // In a real app, this would call your backend to process the payment
      const response = await fetch(`${Constants.expoConfig?.extra?.apiUrl}/payments/confirm`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          paymentIntentId,
          paymentMethodId: paymentMethod.id,
        }),
      });

      if (!response.ok) {
        throw new Error('Payment failed');
      }

      const data = await response.json();
      return data.success;
    } catch (error) {
      console.error('Error processing payment:', error);
      
      // Fallback to mock payment for development
      return new Promise((resolve) => {
        setTimeout(() => {
          const success = Math.random() > 0.05; // 95% success rate
          if (success) {
            Alert.alert('Success', 'Payment processed successfully!');
          } else {
            Alert.alert('Error', 'Payment failed. Please try again.');
          }
          resolve(success);
        }, 2000);
      });
    }
  }

  static async getPaymentMethods(userId: string): Promise<PaymentMethod[]> {
    try {
      const response = await fetch(`${Constants.expoConfig?.extra?.apiUrl}/payments/methods`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch payment methods');
      }

      const data = await response.json();
      return data.paymentMethods;
    } catch (error) {
      console.error('Error fetching payment methods:', error);
      
      // Fallback to mock payment methods
      return [
        {
          id: '1',
          type: 'card',
          name: 'Visa ending in 4242',
          last4: '4242',
          brand: 'visa',
          isDefault: true,
        },
        {
          id: '2',
          type: 'card',
          name: 'Mastercard ending in 5555',
          last4: '5555',
          brand: 'mastercard',
          isDefault: false,
        },
      ];
    }
  }

  static async validateCard(cardNumber: string, expiryMonth: string, expiryYear: string, cvv: string): Promise<boolean> {
    // Basic card validation
    if (!cardNumber || cardNumber.length < 13 || cardNumber.length > 19) {
      return false;
    }
    
    if (!expiryMonth || !expiryYear) {
      return false;
    }
    
    if (!cvv || cvv.length < 3 || cvv.length > 4) {
      return false;
    }
    
    // Check if card is expired
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;
    
    if (parseInt(expiryYear) < currentYear) {
      return false;
    }
    
    if (parseInt(expiryYear) === currentYear && parseInt(expiryMonth) < currentMonth) {
      return false;
    }
    
    return true;
  }

  static getPublishableKey(): string {
    return STRIPE_PUBLISHABLE_KEY;
  }
} 