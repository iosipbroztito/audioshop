import styled from '@emotion/styled';

const colors = {
  bg: '#f8f9fa',
  border: '#e9ecef',
  text: '#ffffffff',
  primary: '#007bff',
  danger: '#dc3545',
};

export const CartContainer = styled.div`
  max-width: 800px;
  margin: 80px auto 2rem; // отступ сверху чтобы не перекрывал header
  padding: 1rem;
`;

export const CartTitle = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  color: ${colors.text};
  margin-bottom: 1.5rem;
`;

export const CartItem = styled.div`
  border: 1px solid ${colors.border};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ItemName = styled.span`
  font-weight: 600;
  font-size: 1rem;
  color: ${colors.text};
`;

export const ItemPrice = styled.span`
  font-size: 0.9rem;
  color: ${colors.text};
`;

export const Button = styled.button<{ variant?: 'primary' | 'danger' }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  margin-left: 0.5rem;
  color: white;
  background-color: ${({ variant }) =>
    variant === 'danger' ? colors.danger : colors.primary};

  &:hover {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Total = styled.p`
  font-size: 1.25rem;
  font-weight: bold;
  text-align: right;
  margin-top: 1rem;
`;
