import styled from '@emotion/styled';

const colors = {
  bg: '#f8f9fa',
  border: '#e9ecef',
  text: '#212529',
  text2: '#ffffff',
  primary: '#007bff',
  success: '#28a745',
  danger: '#dc3545',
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

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
`;

export const Section = styled.div`
  border: 1px solid ${colors.border};
  border-radius: 8px;
  padding: 1.5rem;
  background-color: ${colors.cardBg};
`;

export const SectionTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${colors.text};
  margin-top: 0;
  margin-bottom: 1rem;
`;

export const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

export const Label = styled.label`
  display: block;
  font-weight: 500;
  color: ${colors.text};
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${colors.border};
  border-radius: 6px;
  font-size: 0.95rem;
  color: ${colors.text2};

  &:focus {
    outline: none;
    border-color: ${colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.2);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${colors.border};
  border-radius: 6px;
  font-size: 0.95rem;
  color: ${colors.text2};
  font-family: inherit;
  resize: vertical;
  min-height: 100px;

  &:focus {
    outline: none;
    border-color: ${colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.2);
  }
`;

export const ItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const ItemCard = styled.div`
  padding: 0.75rem;
  border: 1px solid ${colors.border};
  border-radius: 6px;
  background-color: #f8f9fa;
  display: flex;
  justify-content: space-between;
`;

export const ItemName = styled.div`
  font-weight: 600;
  color: ${colors.text};
  font-size: 0.95rem;
  margin-bottom: 0.25rem;
`;

export const ItemMeta = styled.div`
  font-size: 0.85rem;
  color: ${colors.lightText};
  display: flex;
  gap: 0.5rem;
`;

export const TotalSection = styled.div`
  background-color: #f8f9fa;
  border: 1px solid ${colors.border};
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 1rem;
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid ${colors.border};
`;

export const TotalLabel = styled.span`
  color: ${colors.text};
`;

export const TotalValue = styled.span`
  font-weight: 600;
  color: ${colors.text};
`;

export const TotalAmount = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${colors.success};
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  color: white;
  background-color: ${colors.success};
  margin-top: 1rem;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.div`
  padding: 1rem;
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c2c7;
  border-radius: 6px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
`;

export const EmptyCartMessage = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: ${colors.lightText};
  background-color: ${colors.cardBg};
  border: 1px solid ${colors.border};
  border-radius: 8px;
`;