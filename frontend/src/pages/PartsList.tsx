import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  Container,
  Title,
  SearchPanel,
  CardList,
  PartCard,
  PartImage,
  PartInfo,
  PartName,
  PartArticle,
  ArticleBadge,
  PartActions,
  PartPrice,
  PriceLabel,
  PriceValue,
  CartButton,
  EmptyState,
  LoadingState,
  ErrorState,
} from '../styles/PartsList.styles';

interface Part {
  id: number;
  article: string;
  name: string;
  price: number;
  image_url?: string;
}

const LIMIT = 20;

export const PartsList = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [article, setArticle] = useState('');
  const [name, setName] = useState('');

  const loadParts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get<Part[]>('http://localhost:8000/api/v1/parts', {
        params: { article: article || undefined, name: name || undefined, limit: LIMIT },
      });
      setParts(response.data);
    } catch (e) {
      setError('Ошибка загрузки запчастей');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadParts();
  }, []);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      loadParts();
    }
  };

  return (
    <Container>
      <Title>Каталог запчастей</Title>

      <SearchPanel>
        <input 
          placeholder="Артикул" 
          value={article} 
          onChange={(e) => setArticle(e.target.value)}
          onKeyDown={handleSearch}
        />
        <input 
          placeholder="Название" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleSearch}
        />
        <button onClick={loadParts}>Найти</button>
      </SearchPanel>

      {loading && (
        <LoadingState>Загрузка...</LoadingState>
      )}

      {error && (
        <ErrorState>{error}</ErrorState>
      )}

      {!loading && !error && parts.length > 0 && (
        <CardList>
          {parts.map((part) => (
            <PartCard key={part.id} onClick={() => navigate(`/parts/${part.id}`)}>
              <PartImage
                src={part.image_url || '/no-image.png'}
                alt={part.name}
                onError={(e) => {
                  e.currentTarget.src = '/no-image.png';
                }}
              />

              <PartInfo>
                <PartName title={part.name}>{part.name}</PartName>
                <PartArticle>
                  Артикул: <ArticleBadge>{part.article}</ArticleBadge>
                </PartArticle>
              </PartInfo>

              <PartActions>
                <PartPrice>
                  <PriceLabel>Цена</PriceLabel>
                  <PriceValue>{part.price.toLocaleString('ru-RU')} ₽</PriceValue>
                </PartPrice>
                <CartButton
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart({
                      id: part.id,
                      article: part.article,
                      name: part.name,
                      price: part.price,
                    });
                  }}
                >
                  В корзину
                </CartButton>
              </PartActions>
            </PartCard>
          ))}
        </CardList>
      )}

      {!loading && !error && parts.length === 0 && (
        <EmptyState>
          <p>Запчасти не найдены</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Попробуйте изменить параметры поиска
          </p>
        </EmptyState>
      )}
    </Container>
  );
};