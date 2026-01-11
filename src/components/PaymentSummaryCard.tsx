import { formatMoney } from '../utils/formatMoney';
import type { PaymentSummary } from '../types/CartItems';

interface PaymentSummaryCardProps {
  paymentSummaryProps: PaymentSummary | null;
}

export default function PaymentSummaryCard({ paymentSummaryProps }: PaymentSummaryCardProps) {
  if (!paymentSummaryProps) return <div>Loading...</div>;

  return (
    <div className="payment-summary">
      <div className="payment-summary-title">Payment Summary</div>

      <div className="payment-summary-row">
        <div>Items ({paymentSummaryProps.totalItems}):</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummaryProps.productCostCents)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummaryProps.shippingCostCents)}
        </div>
      </div>

      <div className="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummaryProps.totalCostBeforeTaxCents)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummaryProps.taxCents)}
        </div>
      </div>

      <div className="payment-summary-row total-row">
        <div>Order total:</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummaryProps.totalCostCents)}
        </div>
      </div>

      <button className="place-order-button button-primary">Place your order</button>
    </div>
  );
}
