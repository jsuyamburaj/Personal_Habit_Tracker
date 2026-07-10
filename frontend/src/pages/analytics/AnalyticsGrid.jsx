import { Row, Col } from 'react-bootstrap';
import WeeklyChart from '../../components/analytics/WeeklyChart';
import MonthlyChart from '../../components/analytics/MonthlyChart';
import CategoryBreakdown from '../../components/analytics/CategoryBreakdown';
import StreakComparison from '../../components/analytics/StreakComparison';
import CompletionStats from '../../components/analytics/CompletionStats';
import MostConsistentHabit from '../../components/analytics/MostConsistentHabit';

export default function AnalyticsGrid({ data }) {
  return (
    <>
      <Row className="g-4 mb-4">
        <Col lg={8}>
          <WeeklyChart data={data?.weekly} />
        </Col>
        <Col lg={4}>
          <MostConsistentHabit habit={data?.mostConsistent} />
        </Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col md={6}>
          <CategoryBreakdown data={data?.categories} />
        </Col>
        <Col md={6}>
          <CompletionStats data={data?.monthly} />
        </Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col>
          <MonthlyChart data={data?.monthly} />
        </Col>
      </Row>

      <Row className="g-4">
        <Col>
          <StreakComparison habits={data?.habits} />
        </Col>
      </Row>
    </>
  );
}