import { DeliveryOption } from '../types/DeliveryOptions';
import { formatMoney } from '../utils/formatMoney';
import dayjs from 'dayjs';
import { CartItemDetail } from '../types/CartItems';
import { useUpdateDeliveryOption } from '../features/cart/hooks/useCartMutations';

type Props = {
  deliveryOption: DeliveryOption;
  cartItem: CartItemDetail;
  onSelect: (option: DeliveryOption) => void;
};

export default function DeliveryOptionCard({ deliveryOption, cartItem, onSelect }: Props) {
  const updateDelivery = useUpdateDeliveryOption();

  const updateDeliveryOption = () => {
    if (deliveryOption.id !== cartItem.deliveryOptionId) {
      updateDelivery.mutate({ productId: cartItem.productId, deliveryOptionId: deliveryOption.id });
    }
  };

  return (
    <div className="delivery-option">
      <input
        type="radio"
        checked={deliveryOption.id === cartItem.deliveryOptionId}
        className="delivery-option-input"
        name={`delivery-option-${cartItem.productId}`}
        onChange={() => onSelect(deliveryOption)}
        onClick={updateDeliveryOption}
      />
      <div>
        <div className="delivery-option-date">
          {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
        </div>
        <div className="delivery-option-price">
          {deliveryOption.priceCents === 0
            ? 'FREE Shipping'
            : `${formatMoney(deliveryOption.priceCents)} - Shipping`}
        </div>
      </div>
    </div>
  );
}
