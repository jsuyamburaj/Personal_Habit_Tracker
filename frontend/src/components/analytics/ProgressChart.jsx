import { Card } from 'react-bootstrap';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ProgressChart({ data, type = 'bar', title }) {
  const chartData = {
    labels: data.map(d => {
      const date = new Date(d.date);
      return `${date.getMonth() + 1}/${date.getDate()}`;
    }),
    datasets: [
      {
        label: 'Completed',
        data: data.map(d => d.completed),
        backgroundColor: type === 'bar' ? '#3B82F6' : 'rgba(59, 130, 246, 0.1)',
        borderColor: '#3B82F6',
        tension: 0.4,
        fill: type === 'line'
      },
      {
        label: 'Total',
        data: data.map(d => d.total),
        backgroundColor: '#E5E7EB',
        borderColor: '#9CA3AF',
        tension: 0.4,
        hidden: type === 'line'
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: !!title,
        text: title
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  const ChartComponent = type === 'bar' ? Bar : Line;

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div style={{ height: '300px' }}>
          <ChartComponent data={chartData} options={options} />
        </div>
      </Card.Body>
    </Card>
  );
}