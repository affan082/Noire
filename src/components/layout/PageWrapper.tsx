import type { ReactNode } from 'react';
import { MiniCartDrawer } from '../cart/MiniCartDrawer';
import { Footer } from '../footer/Footer';
import { AnnouncementBar } from '../header/AnnouncementBar';
import { Header } from '../header/Header';
import './page-wrapper.css';

interface PageWrapperProps {
  children: ReactNode;
  overlayHeader?: boolean;
}

export const PageWrapper = ({ children, overlayHeader = false }: PageWrapperProps) => (
  <div className="noire-page-wrapper">
    <AnnouncementBar />
    <Header overlay={overlayHeader} />
    <main className="noire-page-wrapper__main">{children}</main>
    <Footer />
    <MiniCartDrawer />
  </div>
);
