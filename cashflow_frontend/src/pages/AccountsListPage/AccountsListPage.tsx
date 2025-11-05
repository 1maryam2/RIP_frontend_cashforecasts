import { type FC, useState, useEffect } from 'react';
import { Header } from '../../components/Header/Header';
import { Footer } from '../../components/Footer/Footer';
import { CartButton } from '../../components/CartButton/CartButton';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import type { Account } from '../../types/types';
import { getAccounts, getCartItemsCount } from '../../utils/api';
import '../AccountsListPage/AccountsListPage.css';

import { Container, Form, Button, InputGroup } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

export const AccountsListPage: FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAccounts();
    loadCartCount();
  }, []);

  const loadAccounts = async () => {
    setLoading(true);
    try {
      const data = await getAccounts({ search: searchValue });
      setAccounts(data);
    } catch (error) {
      console.error('Error loading accounts:', error);
    } finally {
      setLoading(false);
    }
  };
  const loadCartCount = async () => {
    try {
      const count = await getCartItemsCount();
      setCartItemsCount(count);
    } catch (error) {
      console.error('Error loading cart count:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadAccounts();
  };

  const handleAddToCart = async (accountId: number) => {
    console.log('Add to cart:', accountId);
    await loadCartCount();
    await loadAccounts();
  };



  return (
    <>
        <div className="page-layout">
      <Header />
      <Container as="main" className="main-content">
        <Breadcrumbs />
        <h1 className="text-center">Добавьте счёт в ваш прогноз</h1>
        <div className="search-container">
          <Form onSubmit={handleSearch}>
            <InputGroup>
              <Form.Control
                type="text"
                placeholder="Введите название операции"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <Button variant="dark" type="submit" disabled={loading}>
                {loading ? '...' : 'найти'}
              </Button>
            </InputGroup>
          </Form>
        </div>

        <div className="cards-grid">
          {accounts.map((account) => (
            <div key={account.id} className="card">
              <img
                src={account.image || '/default-image.jpg'}
                alt={account.title}
                className="icon-wrapper"
                onError={(e) => {
                  if (e.currentTarget.src !== '/default-image.jpg') {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/default-image.jpg';
                  }
                }}
              />
              <div className="card-body">
                <h3 className="card-title">{account.title}</h3>
                <div className="card-buttons">
                  <LinkContainer to={`/account/${account.id}`}>
                    <Button variant="outline-light">
                      Подробнее
                    </Button>
                  </LinkContainer>
                  
                  {account.inCart ? (
                    <Button variant="dark" disabled>Добавлено</Button>
                  ) : (
                    <Button variant="secondary" onClick={() => handleAddToCart(account.id)}>
                      Добавить
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <CartButton itemsCount={cartItemsCount} />
      <Footer />
      </div>
    </>
  );
};