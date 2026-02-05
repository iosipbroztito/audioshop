import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import {
  Container,
  Title,
  Content,
  Section,
  SectionTitle,
  FormGroup,
  Label,
  Input,
  TextArea,
  ItemsList,
  ItemCard,
  ItemName,
  ItemMeta,
  TotalSection,
  TotalRow,
  TotalLabel,
  TotalValue,
  TotalAmount,
  SubmitButton,
  ErrorMessage,
  EmptyCartMessage,
} from '../styles/CheckoutPage.styles';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, clearCart } = useCart();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setForm(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    if (items.length === 0) {
      setError('Корзина пуста');
      return;
    }

    if (!form.fullName || !form.phone || !form.email || !form.address) {
      setError('Заполните все поля');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:8000/api/v1/orders', {
        full_name: form.fullName,
        phone: form.phone,
        email: form.email,
        address: form.address,
        items: items.map((item) => ({
          part_id: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
      });

      clearCart();
      navigate('/services');
    } catch {
      setError('Ошибка при оформлении заказа');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <Container>
        <Title>Оформление заказа</Title>
        <EmptyCartMessage>
          <p>Корзина пуста</p>
          <button 
            onClick={() => navigate('/parts')}
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Перейти в каталог
          </button>
        </EmptyCartMessage>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Оформление заказа</Title>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <Content>
        <div>
          <Section>
            <SectionTitle>Контактная информация</SectionTitle>
            <FormGroup>
              <Label htmlFor="fullName">ФИО</Label>
              <Input
                id="fullName"
                placeholder="Иванов Иван Иванович"
                value={form.fullName}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="phone">Телефон</Label>
              <Input
                id="phone"
                placeholder="+7 (999) 123-45-67"
                value={form.phone}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="example@mail.ru"
                value={form.email}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="address">Адрес доставки</Label>
              <TextArea
                id="address"
                placeholder="Город, улица, дом, квартира"
                value={form.address}
                onChange={handleChange}
              />
            </FormGroup>
          </Section>
        </div>

        <div>
          <Section>
            <SectionTitle>Состав заказа</SectionTitle>
            <ItemsList>
              {items.map((item) => (
                <ItemCard key={item.id}>
                  <div>
                    <ItemName>{item.name}</ItemName>
                    <ItemMeta>
                      {item.quantity} шт. × {item.price} ₽
                    </ItemMeta>
                  </div>
                  <div style={{ fontWeight: '600' }}>
                    {item.price * item.quantity} ₽
                  </div>
                </ItemCard>
              ))}
            </ItemsList>

            <TotalSection>
              <SectionTitle>Итоговая сумма</SectionTitle>
              <TotalRow>
                <TotalLabel>Товары ({items.length})</TotalLabel>
                <TotalValue>{total} ₽</TotalValue>
              </TotalRow>
              <TotalRow>
                <TotalLabel>Доставка</TotalLabel>
                <TotalValue>Бесплатно</TotalValue>
              </TotalRow>
              <TotalRow style={{ borderBottom: 'none', marginBottom: 0 }}>
                <TotalLabel>Итого к оплате:</TotalLabel>
                <TotalAmount>{total} ₽</TotalAmount>
              </TotalRow>
            </TotalSection>

            <SubmitButton onClick={handleSubmit} disabled={loading}>
              {loading ? 'Отправка...' : 'Подтвердить заказ'}
            </SubmitButton>

            <div style={{ fontSize: '0.85rem', color: '#6c757d', textAlign: 'center', marginTop: '1rem' }}>
              Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных
            </div>
          </Section>
        </div>
      </Content>
    </Container>
  );
};