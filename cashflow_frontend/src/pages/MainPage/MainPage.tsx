// src/pages/MainPage/MainPage.tsx (Новая главная страница)

import { type FC } from 'react';
import { Header } from '../../components/Header/Header';
import { Footer } from '../../components/Footer/Footer';
import { Container, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import './MainPage.css';

// <<< УБЕДИТЕСЬ, ЧТО ЗДЕСЬ НАПИСАНО ИМЕННО "MainPage" >>>
export const MainPage: FC = () => {
  return (
    <div className="page-layout">
      <Header />
      <Container as="main" className="main-content text-center">
        <div className="hero-section">
          <h1>Добро пожаловать в CashFlow</h1>
          <p className="lead">
            Ваш персональный инструмент для анализа и прогнозирования денежных потоков.
            Добавляйте счета, отслеживайте доходы и расходы, стройте точные прогнозы для вашего бизнеса.
          </p>
          <hr />
          <p>
            Начните работу, перейдя к списку доступных операций.
          </p>
          <LinkContainer to="/accounts">
            <Button variant="secondary" size="lg">
              Перейти к счетам
            </Button>
          </LinkContainer>
        </div>
      </Container>
      <Footer />
    </div>
  );
};