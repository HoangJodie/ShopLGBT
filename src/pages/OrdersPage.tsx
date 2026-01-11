import { useEffect, useState } from 'react'
import Header from '../components/Header'
import { CartItemsProps } from '../types/CartItems'
import './OrdersPage.css'
import { Order } from '../types/Orders';
import OrderItem from '../components/OrderItem';

export default function OrdersPage({ cartItems }: CartItemsProps) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const getOrders = async () => {
      try {
        const response = await fetch('/api/orders?expand=products');
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    }
    getOrders();
  }, []);

  return (
    <>
      <Header cartItems={cartItems} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">

          {orders.map((order: Order) => (
            <OrderItem key={order.id} {...order} />
          ))}
        </div>
      </div>
    </>
  )
}
