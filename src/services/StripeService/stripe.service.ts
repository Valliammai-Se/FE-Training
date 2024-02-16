import { useState } from "react";
import Notification from "../../shared/components/Notification";
import { NotificationTypes } from "../../enums/notificationTypes";
import { StripeCardElement } from "@stripe/stripe-js";
import { useStripe } from "@stripe/react-stripe-js";
import { StripePaymentMethodTypes } from "../../enums/stripePaymentMethodTypes.enum";

const StripeService = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const stripe = useStripe();

  const createStripePaymentMethod = async (
    name: string,
    card: StripeCardElement
  ) => {
    try {
      if (!stripe) return;
      setLoading(true);
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: StripePaymentMethodTypes.CARD,
        card,
        billing_details: {
          name
        }
      });
      if (paymentMethod?.id) return paymentMethod.id;
      else if (error?.message) {
        Notification({
          type: NotificationTypes.ERROR,
          message: "",
          description: error.message
        });
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const confirmStripePaymentIntent = async (clientSecret: string) => {
    try {
      if (!stripe) return;
      setLoading(true);
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret
      );
      if (paymentIntent?.status === "succeeded") {
        Notification({
          type: NotificationTypes.SUCCESS,
          message: "",
          description: `Payment ${paymentIntent.status}`
        });
        return true;
      }
      if (error?.message) {
        Notification({
          type: NotificationTypes.ERROR,
          message: "",
          description: error.message
        });
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createStripePaymentMethod,
    confirmStripePaymentIntent
  };
};

export default StripeService;
