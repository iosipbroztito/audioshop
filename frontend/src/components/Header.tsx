import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StyledHeader, Nav, NavLink } from '../styles/NavStyles';
import { LeftSection, RightSection } from '../styles/Header.styles';
const Navigation = () => (
  <Nav>
    <NavLink to="/">Главная</NavLink>
    <NavLink to="/services">Список заказов</NavLink>
    <NavLink to="/parts">Каталог запчастей</NavLink>
  </Nav>
);

export const Header = () => {
  const navigate = useNavigate();

  const leftSection = (
    <LeftSection>
      <Navigation />
    </LeftSection>
  );

  const rightSection = (
    <RightSection>
      <NavLink to="/cart" style={{ backgroundColor: '#007bff', color: '#fff', padding: '0.5rem 1rem', borderRadius: '4px' }}>
        Корзина
      </NavLink>
    </RightSection>
  );

  return (
    <StyledHeader>
      {leftSection}
      {rightSection}
    </StyledHeader>
  );
};
