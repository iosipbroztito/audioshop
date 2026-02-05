import styled from '@emotion/styled';

const colors = {
  bg: '#f8f9fa',
  border: '#e9ecef',
  text: '#212529',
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

export const PartCard = styled.div`
  border: 1px solid ${colors.border};
  border-radius: 8px;
  padding: 2rem;
  background-color: ${colors.cardBg};
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`;

export const ImageContainer = styled.div`
  flex: 0 0 300px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    flex: none;
    width: 100%;
  }
`;

export const PartImage = styled.img`
  width: 100%;
  max-width: 300px;
  height: 300px;
  object-fit: contain;
  border: 1px solid ${colors.border};
  border-radius: 6px;
  padding: 0.5rem;
  background-color: white;
`;

export const InfoContainer = styled.div`
  flex: 1;
`;

export const PartName = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${colors.text};
  margin-top: 0;
  margin-bottom: 1rem;
  line-height: 1.4;
`;

export const PartArticle = styled.div`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #f0f7ff;
  color: #0056cc;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  border: 1px solid #d0e2ff;
`;

export const Description = styled.div`
  margin: 1.5rem 0;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 6px;
  border-left: 3px solid ${colors.primary};
`;

export const DescriptionText = styled.p`
  margin: 0;
  color: ${colors.text};
  line-height: 1.6;
  font-size: 0.95rem;
`;

export const PriceSection = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background-color: #f8f9fa;
  border-radius: 6px;
  border: 1px solid ${colors.border};
`;

export const PriceLabel = styled.div`
  font-size: 0.9rem;
  color: ${colors.lightText};
  margin-bottom: 0.25rem;
`;

export const PriceValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${colors.success};
  margin-bottom: 1rem;
`;

export const CartButton = styled.button`
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  color: white;
  background-color: ${colors.success};
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const CompatibilitySection = styled.div`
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

export const CompatibilityList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 0.75rem;
`;

export const CompatibilityItem = styled.div`
  padding: 0.75rem;
  background-color: #f8f9fa;
  border: 1px solid ${colors.border};
  border-radius: 6px;
  font-size: 0.9rem;
`;

export const CarBrand = styled.div`
  font-weight: 600;
  color: ${colors.primary};
`;

export const CarModel = styled.div`
  color: ${colors.text};
  margin: 0.25rem 0;
`;

export const CarYears = styled.div`
  font-size: 0.85rem;
  color: ${colors.lightText};
`;