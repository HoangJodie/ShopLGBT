import React from 'react'
import { Order, OrderProduct } from '../types/Orders'
import dayjs from 'dayjs'
import { formatMoney } from '../utils/formatMoney'
import OrderDetail from './OrderDetail'

export default function OrderItem(order: Order) {
    return (
        <div className="order-container">

            <div className="order-header">
                <div className="order-header-left-section">
                    <div className="order-date">
                        <div className="order-header-label">Order Placed:</div>
                        <div>{dayjs(order.orderTimeMs).format('MMMM D')}</div>
                    </div>
                    <div className="order-total">
                        <div className="order-header-label">Total:</div>
                        <div>{formatMoney(order.totalCostCents)}</div>
                    </div>
                </div>

                <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{order.id}</div>
                </div>
            </div>

            {order.products.map((orderProduct: OrderProduct) => (
                <OrderDetail key={orderProduct.productId} {...orderProduct} />
            ))}
        </div>
    )
}
