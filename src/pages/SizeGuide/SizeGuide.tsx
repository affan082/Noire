import { useState } from 'react';
import { Container, Table } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './size-guide.css';

const rowsCm = [
  { size: 'XS', chest: '86–91', waist: '71–76', hip: '86–91' },
  { size: 'S', chest: '92–97', waist: '77–82', hip: '92–97' },
  { size: 'M', chest: '98–103', waist: '83–88', hip: '98–103' },
  { size: 'L', chest: '104–110', waist: '89–95', hip: '104–110' },
  { size: 'XL', chest: '111–118', waist: '96–103', hip: '111–118' },
  { size: 'XXL', chest: '119–126', waist: '104–111', hip: '119–126' },
];

const toInches = (range: string) =>
  range
    .split('–')
    .map((n) => (Number(n) / 2.54).toFixed(1))
    .join('–');

export const SizeGuide = () => {
  useDocumentTitle('Size Guide');
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Size Guide' }]} />
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <span className="section-eyebrow">XS – XXL System</span>
            <h1 className="section-heading mt-1">Size Guide</h1>
          </div>
          <div className="d-flex gap-2">
            <Button tone={unit === 'cm' ? 'primary' : 'outline'} onClick={() => setUnit('cm')}>CM</Button>
            <Button tone={unit === 'in' ? 'primary' : 'outline'} onClick={() => setUnit('in')}>INCHES</Button>
          </div>
        </div>

        <div className="noire-size-table-wrap">
          <Table responsive className="mb-0">
            <thead>
              <tr>
                <th>Size</th>
                <th>Chest ({unit})</th>
                <th>Waist ({unit})</th>
                <th>Hip ({unit})</th>
              </tr>
            </thead>
            <tbody>
              {rowsCm.map((row) => (
                <tr key={row.size}>
                  <td className="fw-bold">{row.size}</td>
                  <td>{unit === 'cm' ? row.chest : toInches(row.chest)}</td>
                  <td>{unit === 'cm' ? row.waist : toInches(row.waist)}</td>
                  <td>{unit === 'cm' ? row.hip : toInches(row.hip)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Container>
    </PageWrapper>
  );
};
