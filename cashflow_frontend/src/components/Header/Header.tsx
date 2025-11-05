import type { FC } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import './Header.css';

export const Header: FC = () => {
  return (
    // Убираем expand="lg", чтобы меню не сворачивалось
    <Navbar bg="dark" variant="dark">
      <Container> 
        <LinkContainer to="/mainPage">
          <Navbar.Brand>
            <span className="logo-cash">Cash</span>
            <span className="logo-flow">Flow</span>
          </Navbar.Brand>
        </LinkContainer>
        <Nav className="ms-auto">
          <LinkContainer to="/">
            <Nav.Link>Главная</Nav.Link>
          </LinkContainer>
          <LinkContainer to="/accounts">
            <Nav.Link>Счета</Nav.Link>
          </LinkContainer>
        </Nav>
      </Container>
    </Navbar>
  );
};