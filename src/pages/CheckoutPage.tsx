import { useDeliveryOptions } from '../features/cart/hooks/useDeliveryOptions';
import { usePaymentSummary } from '../features/cart/hooks/usePaymentSummary';
import { useCart } from '../features/cart/hooks/useCart';
import CartItem from '../components/CartItem';
import PaymentSummaryCard from '../components/PaymentSummaryCard';
import './CheckoutPage.css';
import './checkout-header.css';
import { Link } from 'react-router';

export default function CheckoutPage() {
  const { items } = useCart();
  const { data: paymentSummary } = usePaymentSummary();
  const { data: deliveryOptions = [] } = useDeliveryOptions();

    return (
        <>
            <div className="checkout-header">
                <div className="header-content">
                    <div className="checkout-header-left-section">
                        <Link to="/">
                            <img className="logo" src="images/logo.png" />
                            <img className="mobile-logo" src="images/mobile-logo.png" />
                        </Link>
                    </div>

                    <div className="checkout-header-middle-section">
                        Checkout (<Link className="return-to-home-link"
                            to="/">{paymentSummary?.totalItems} items</Link>)
                    </div>

                    <div className="checkout-header-right-section">
                        <img src="images/icons/checkout-lock-icon.png" />
                    </div>
                </div>
            </div>

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <div className="order-summary">
                        {items.map((item) => (
                            <CartItem key={item.id} cartItem={item} deliveryOptions={deliveryOptions} />
                        ))}
                    </div>
                    <PaymentSummaryCard paymentSummaryProps={paymentSummary ?? null} />
                </div>
            </div>
        </>
    )
}
