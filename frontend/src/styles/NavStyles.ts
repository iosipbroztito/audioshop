import styled from "@emotion/styled";
import { Link } from "react-router-dom";

const colors = {
  bg: '#70ade6ff',
  border: '#e9ecef',
  text: '#343a40',
  textSecondary: '#ffffffff',
  link: '#ffffffff',
  primary: '#007bff',
  secondary: '#6c757d',
  success: '#28a745',
};

const transitions = {
  hover: 'background-color 0.2s ease',
};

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