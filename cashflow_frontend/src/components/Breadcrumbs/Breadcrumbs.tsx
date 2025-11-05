import type { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Breadcrumb } from 'react-bootstrap';
interface BreadcrumbsProps {
  pageTitle?: string;
}

export const Breadcrumbs: FC<BreadcrumbsProps> = ({ pageTitle }) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);
  if (pathnames.length === 0) {
    return null;
  }
  const isAccountsSection = pathnames.includes('accounts') || pathnames.includes('account');

  return (
    <Breadcrumb>
      <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
        Главная
      </Breadcrumb.Item>
      {isAccountsSection && (
        <Breadcrumb.Item 
          linkAs={Link} 
          linkProps={{ to: '/accounts' }}
          active={!pageTitle} 
        >
          Счета
        </Breadcrumb.Item>
      )}
      {pageTitle && (
        <Breadcrumb.Item active>
          {pageTitle}
        </Breadcrumb.Item>
      )}
    </Breadcrumb>
  );
};