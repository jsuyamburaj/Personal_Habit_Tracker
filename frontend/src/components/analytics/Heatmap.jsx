import { Card } from 'react-bootstrap';
import { useEffect, useRef } from 'react';

export default function Heatmap({ data }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    const cellSize = 20;
    const padding = 30;

    // Draw heatmap
    data.forEach((item, index) => {
      const x = padding + (index % 7) * cellSize;
      const y = padding + Math.floor(index / 7) * cellSize;

      // Calculate color intensity based on percentage
      const intensity = Math.min(1, item.percentage / 100);
      const color = `rgba(59, 130, 246, ${intensity})`;

      ctx.fillStyle = color;
      ctx.fillRect(x, y, cellSize - 2, cellSize - 2);

      // Add border
      ctx.strokeStyle = '#E5E7EB';
      ctx.strokeRect(x, y, cellSize - 2, cellSize - 2);

      // Add date label
      if (index % 7 === 0) {
        ctx.fillStyle = '#6B7280';
        ctx.font = '10px Arial';
        ctx.fillText(new Date(item.date).getDate(), x - 15, y + 10);
      }
    });

    // Add month labels
    const months = [...new Set(data.map(d => {
      return new Date(d.date).toLocaleString('default', { month: 'short' });
    }))];

    months.forEach((month, index) => {
      ctx.fillStyle = '#6B7280';
      ctx.font = '10px Arial';
      ctx.fillText(month, padding + (index * 7 * cellSize), padding - 5);
    });

  }, [data]);

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <h6 className="mb-0 fw-bold">Activity Heatmap</h6>
      </Card.Header>
      <Card.Body className="text-center">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={200}
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      </Card.Body>
    </Card>
  );
}