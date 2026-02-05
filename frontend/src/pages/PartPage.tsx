import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import {
  Container,
  Title,
  PartCard,
  ImageContainer,
  PartImage,
  InfoContainer,
  PartName,
  PartArticle,
  Description,
  DescriptionText,
  PriceSection,
  PriceLabel,
  PriceValue,
  CartButton,
  CompatibilitySection,
  SectionTitle,
  CompatibilityList,
  CompatibilityItem,
  CarBrand,
  CarModel,
  CarYears,
} from '../styles/PartPage.styles';

interface Compatibility {
  brand: string;
  model: string;
  year_from: number;
  year_to: number;
}

interface Part {
  id: number;
  article: string;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  compatibility: Compatibility[];
}

export const PartPage = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const [part, setPart] = useState<Part | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const loadPart = async () => {
      setLoading(true);
      try {
        const response = await axios.get<Part>(
          `http://localhost:8000/api/v1/parts/${id}`
        );
        setPart(response.data);
      } catch {
        setError('Не удалось загрузить запчасть');
      } finally {
        setLoading(false);
      }
    };

    loadPart();
  }, [id]);

  const handleAddToCart = async () => {
    if (!part) return;
    
    setAddingToCart(true);
    try {
      addToCart({
        id: part.id,
        article: part.article,
        name: part.name,
        price: part.price,
      });
      
      // Небольшая задержка для UX
      await new Promise(resolve => setTimeout(resolve, 300));
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <Title>Карточка товара</Title>
        <p>Загрузка...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Title>Карточка товара</Title>
        <p style={{ color: 'red' }}>{error}</p>
      </Container>
    );
  }

  if (!part) {
    return (
      <Container>
        <Title>Карточка товара</Title>
        <p>Запчасть не найдена</p>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Карточка товара</Title>

      <PartCard>
        <ImageContainer>
          <PartImage
            src={part.image_url || '/no-image.png'}
            alt={part.name}
            onError={(e) => {
              e.currentTarget.src = '/no-image.png';
            }}
          />
        </ImageContainer>

        <InfoContainer>
          <PartName>{part.name}</PartName>
          <PartArticle>Артикул: {part.article}</PartArticle>

          {part.description && (
            <Description>
              <DescriptionText>{part.description}</DescriptionText>
            </Description>
          )}

          <PriceSection>
            <PriceLabel>Цена</PriceLabel>
            <PriceValue>{part.price.toLocaleString('ru-RU')} ₽</PriceValue>
            <CartButton 
              onClick={handleAddToCart} 
              disabled={addingToCart}
            >
              {addingToCart ? 'Добавляем...' : 'В корзину'}
            </CartButton>
          </PriceSection>
        </InfoContainer>
      </PartCard>

      {part.compatibility.length > 0 && (
        <CompatibilitySection>
          <SectionTitle>Применимость</SectionTitle>
          <CompatibilityList>
            {part.compatibility.map((c, index) => (
              <CompatibilityItem key={index}>
                <CarBrand>{c.brand}</CarBrand>
                <CarModel>{c.model}</CarModel>
                <CarYears>
                  {c.year_from} – {c.year_to}
                </CarYears>
              </CompatibilityItem>
            ))}
          </CompatibilityList>
        </CompatibilitySection>
      )}
    </Container>
  );
};