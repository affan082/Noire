import { Container } from 'react-bootstrap';
import { siteConfig } from '../../config/site-config';
import './announcement-bar.css';

export const AnnouncementBar = () => (
  <div className="noire-announcement" role="region" aria-label="Store announcement">
    <Container fluid className="text-center">
      <span className="noire-announcement__text">{siteConfig.announcementText}</span>
    </Container>
  </div>
);
