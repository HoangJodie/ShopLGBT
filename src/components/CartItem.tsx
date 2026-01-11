import { useEffect, useState } from 'react';
import { CartItemDetail } from '../types/CartItems';
import { formatMoney } from '../utils/formatMoney';
import { DeliveryOption } from '../types/DeliveryOptions';
import DeliveryOptionCard from './DeliveryOptionCard';
import dayjs from 'dayjs';
import { useRemoveCartItem } from '../features/cart/hooks/useCartMutations';

export default function CartItem({
  cartItem,
  deliveryOptions,
}: {
  cartItem: CartItemDetail;
  deliveryOptions: DeliveryOption[];
}) {
  const [selectedDeliveryOption, setSelectedDeliveryOption] = useState<DeliveryOption | null>(null);
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const removeItem = useRemoveCartItem();

  const handleSelectDeliveryOption = (option: DeliveryOption) => {
    setSelectedDeliveryOption(option);
    setDeliveryDate(dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D'));
  };

  useEffect(() => {
    const defaultOption = deliveryOptions.find((o) => o.id === cartItem.deliveryOptionId);
    if (defaultOption) {
      setSelectedDeliveryOption(defaultOption);
      setDeliveryDate(dayjs(defaultOption.estimatedDeliveryTimeMs).format('dddd, MMMM D'));
    }
  }, [cartItem.deliveryOptionId, deliveryOptions]);

  const handleRemoveItem = () => {
    removeItem.mutate(cartItem.productId);
  };

    return (
        <div className="cart-item-container">
            <div className="delivery-date">
                Delivery date: {deliveryDate}
            </div>

            <div className="cart-item-details-grid">
                <img className="product-image"
                    src={cartItem.product.image} />

                <div className="cart-item-details">
                    <div className="product-name">
                        {cartItem.product.name}
                    </div>
                    <div className="product-price">
                        {formatMoney(cartItem.product.priceCents)}
                    </div>
                    <div className="product-quantity">
                        <span>
                            Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                        </span>
                        <span className="update-quantity-link link-primary">
                            Update
                        </span>
                        <span className="delete-quantity-link link-primary" onClick={handleRemoveItem}>
                            Delete
                        </span>
                    </div>
                </div>

                <div className="delivery-options">
                    <div className="delivery-options-title">
                        Choose a delivery option:
                    </div>

                    {deliveryOptions.map((deliveryOption: DeliveryOption) => (
                        <DeliveryOptionCard
                            key={deliveryOption.id}
                            deliveryOption={deliveryOption}
                            cartItem={{ ...cartItem, deliveryOptionId: selectedDeliveryOption?.id ?? cartItem.deliveryOptionId }}
                            onSelect={handleSelectDeliveryOption}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
