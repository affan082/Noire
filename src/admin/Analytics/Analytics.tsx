import { Col, Row, Stack } from 'react-bootstrap';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { AdminLayout } from '../AdminLayout';
import './analytics.css';

const deptShare = [
  { label: 'Men', pct: 46 },
  { label: 'Women', pct: 39 },
  { label: 'Accessories', pct: 15 },
];

export const Analytics = () => {
  useDocumentTitle('Admin Analytics');
  return (
    <AdminLayout>
      <h1 className="section-heading mb-4">Analytics (Mock Data)</h1>
      <Row className="g-4">
        <Col xs={12} md={6}>
          <div className="noire-analytics-card">
            <h2 className="h6 text-uppercase fw-bold mb-3">Sales Share by Department</h2>
            <Stack gap={3}>
              {deptShare.map((row) => (
                <div key={row.label}>
                  <div className="d-flex justify-content-between small mb-1">
                    <span>{row.label}</span>
                    <strong className="font-mono-meta">{row.pct}%</strong>
                  </div>
                  <div className="noire-bar-track">
                    <div className="noire-bar-fill" style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </Stack>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="noire-analytics-card">
            <h2 className="h6 text-uppercase fw-bold mb-3">Storefront Snapshot</h2>
            <p className="small mb-2">Average Order Value: <strong>Rs. 18,385</strong></p>
            <p className="small mb-2">Repeat Customer Rate: <strong>34%</strong></p>
            <p className="small mb-0">Top City: <strong>Lahore, Pakistan</strong></p>
          </div>
        </Col>
      </Row>
    </AdminLayout>
  );
};
