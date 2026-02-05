import styled from '@emotion/styled';

const colors = {
  bg: '#f8f9fa',
  border: '#e9ecef',
  text: '#212529',
  text2: '#ffffff',
  primary: '#007bff',
  success: '#28a745',
  hoverCard: '#e9f2ff',
  cardBg: '#ffffff',
  lightText: '#6c757d',
};

export const Container = styled.div`
  max-width: 900px;
  margin: 80px auto 2rem;
  padding: 1.5rem;
  background-color: ${colors.bg};
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
`;

export const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: bold;
  color: ${colors.text};
  margin-bottom: 1.5rem;
`;

export const SearchPanel = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;

  input {
    flex: 1;
    padding: 0.5rem 0.75rem;
    border: 1px solid ${colors.border};
    border-radius: 6px;
    font-size: 0.95rem;
    color: ${colors.text2};

    &:focus {
      outline: none;
      border-color: ${colors.primary};
      box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.2);
    }
  }

  button {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 6px;
    background-color: ${colors.primary};
    color: white;
    font-weight: 500;
    cursor: pointer;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.85;
    }
  }
`;

export const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const PartCard = styled.div`
  border: 1px solid ${colors.border};
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  align-items: center;
  background-color: ${colors.cardBg};
  cursor: pointer;
  transition: all 0.2s ease;
  gap: 1rem;

  &:hover {
    background-color: ${colors.hoverCard};
    border-color: ${colors.primary};
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.08);
  }
`;

export const PartImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  border-radius: 6px;
  border: 1px solid ${colors.border};
  padding: 0.25rem;
  background-color: white;
  flex-shrink: 0;
`;

export const PartInfo = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  gap: 0.25rem;
`;

export const PartName = styled.span`
  font-weight: 600;
  font-size: 1rem;
  color: ${colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PartArticle = styled.span`
  font-size: 0.9rem;
  color: ${colors.lightText};
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
`;

export const ArticleBadge = styled.span`
  background-color: #f0f7ff;
  color: #0056cc;
  padding: 0.15rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid #d0e2ff;
`;

export const PartActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
`;

export const PartPrice = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
`;

export const PriceLabel = styled.span`
  font-size: 0.8rem;
  color: ${colors.lightText};
`;

export const PriceValue = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${colors.success};
`;

export const CartButton = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  color: white;
  background-color: ${colors.success};
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    opacity: 0.85;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: ${colors.lightText};
  background-color: ${colors.cardBg};
  border: 1px solid ${colors.border};
  border-radius: 8px;
`;

export const LoadingState = styled.div`
  text-align: center;
  padding: 2rem;
  color: ${colors.lightText};
`;

export const ErrorState = styled.div`
  text-align: center;
  padding: 2rem;
  color: #dc3545;
  background-color: #f8d7da;
  border: 1px solid #f5c2c7;
  border-radius: 8px;
`;