import { Accordion, Container } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './faq.css';

const faqs = [
  {
    q: 'Do you offer free shipping across Pakistan?',
    a: 'Yes — orders above Rs. 1,000 qualify for free standard shipping nationwide. Orders under Rs. 1,000 carry a flat Rs. 250 fee.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery takes 3–5 business days across Pakistan. Express courier delivery takes 1–2 business days in major cities.',
  },
  {
    q: 'What is your return and exchange policy?',
    a: 'Unworn items with original tags may be returned or exchanged within 14 days of delivery.',
  },
  {
    q: 'How do NOIRE garments fit?',
    a: 'Most outerwear and hoodies are cut with a relaxed, structured drape. Check our Size Guide for exact CM and inch measurements.',
  },
  {
    q: 'Are online payments live in this preview?',
    a: 'No — this is a frontend-only MVP preview. Checkout, authentication, and orders use simulated mock data until backend integration.',
  },
];

export const FAQ = () => {
  useDocumentTitle('FAQ');

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
        <h1 className="section-heading mb-4">Frequently Asked Questions</h1>
        <Accordion defaultActiveKey="0" className="noire-faq">
          {faqs.map((item, idx) => (
            <Accordion.Item key={item.q} eventKey={String(idx)}>
              <Accordion.Header>{item.q}</Accordion.Header>
              <Accordion.Body>{item.a}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </PageWrapper>
  );
};
