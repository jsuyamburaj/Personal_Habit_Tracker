import { Card } from 'react-bootstrap';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function WeeklyChart({ data }) {
  const chartData = {
    labels: data.map(d => {
      const date = new Date(d.date);
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    }),
    datasets: [
      {
        label: 'Completed Habits',
        data: data.map(d => d.completed),
        backgroundColor: '#3B82F6',
        borderRadius: 6,
      },
      {
        label: 'Total Habits',
        data: data.map(d => d.total),
        backgroundColor: '#E5E7EB',
        borderRadius: 6,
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
        display: true,
        text: 'Weekly Progress'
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

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div style={{ height: '300px' }}>
          <Bar data={chartData} options={options} />
        </div>
      </Card.Body>
    </Card>
  );
}