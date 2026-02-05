import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

const colors = {
  bg: '#f8f9fa',
  border: '#e9ecef',
  text: '#343a40',
  textSecondary: '#6c757d',
  link: '#495057',
  primary: '#007bff',
  secondary: '#6c757d',
  success: '#28a745',
};

const transitions = {
  hover: 'background-color 0.2s ease',
};

export const StyledHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  padding: 0 2rem;
  background-color: ${colors.bg};
  border-bottom: 1px solid ${colors.border};
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-sizing: border-box;
`;

export const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

export const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const StyledLogo = styled.div`
  font-size: 1.25rem;
  font-weight: bold;
  color: ${colors.text};
`;

export const StyledLogoLink = styled(Link)`
  text-decoration: none;
  color: inherit;
`;

export const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;
`;

export const NavLink = styled(Link)`
  color: ${colors.link};
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
  transition: ${transitions.hover};
  cursor: pointer;

  &:hover {
    background-color: rgba(0, 0, 0, 0.03);
  }
`;

export const UserName = styled.span`
  color: ${colors.textSecondary};
  font-size: 0.9rem;
`;

export const AuthButton = styled.button<{ variant: 'primary' | 'secondary' | 'success' }>`
  padding: 0.5rem 1rem;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: ${transitions.hover};

  background-color: ${p =>
    p.variant === 'primary' ? colors.primary :
    p.variant === 'secondary' ? colors.secondary :
    colors.success};

  &:hover {
    background-color: ${p =>
      p.variant === 'primary' ? '#0069d9' :
      p.variant === 'secondary' ? '#5a6268' :
      '#218838'};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;