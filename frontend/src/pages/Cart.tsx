import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import {
  CartContainer,
  CartTitle,
  CartItem,
  ItemInfo,
  ItemName,
  ItemPrice,
  Button,
  Total,
} from '../styles/Cart.styles';

export const Cart = () => {
  const navigate = useNavigate();
  const {
    items,
    addToCart,
    removeOneFromCart,
    removeItemCompletely,
    clearCart,
  } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContainer>
      <CartTitle>Корзина</CartTitle>

      {items.length === 0 && <p>Корзина пуста</p>}

      {items.map((item) => (
        <CartItem key={item.id}>
          <ItemInfo>
            <ItemName>{item.name}</ItemName>
            <ItemPrice>
              {item.price} ₽ × {item.quantity}
            </ItemPrice>
          </ItemInfo>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button onClick={() => removeOneFromCart(item.id)}>−</Button>
            <Button onClick={() => addToCart(item)}>+</Button>
            <Button
              variant="danger"
              onClick={() => removeItemCompletely(item.id)}
            >
              Удалить
            </Button>
          </div>
        </CartItem>
      ))}

      {items.length > 0 && (
        <>
          <Total>Итого: {total} ₽</Total>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: '1rem',
            }}
          >
            <Button variant="danger" onClick={clearCart}>
              Очистить корзину
            </Button>
            <Button onClick={() => navigate('/checkout')}>
              Перейти к оформлению
            </Button>
          </div>
        </>
      )}
    </CartContainer>
  );
};
