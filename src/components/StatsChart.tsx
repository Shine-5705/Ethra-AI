import { useEffect, useRef } from 'react';

export default function StatsChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Sample data for the last 7 days
    const data = [
      { day: 'Mon', present: 85, absent: 15 },
      { day: 'Tue', present: 92, absent: 8 },
      { day: 'Wed', present: 78, absent: 22 },
      { day: 'Thu', present: 88, absent: 12 },
      { day: 'Fri', present: 95, absent: 5 },
      { day: 'Sat', present: 70, absent: 30 },
      { day: 'Sun', present: 65, absent: 35 }
    ];

    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = '#f3f4f6';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight / 5) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw bars
    const barWidth = chartWidth / data.length / 2;
    const maxValue = 100;

    data.forEach((item, index) => {
      const x = padding + (chartWidth / data.length) * index + barWidth / 2;
      
      // Present bar (blue)
      const presentHeight = (item.present / maxValue) * chartHeight;
      const presentGradient = ctx.createLinearGradient(0, padding, 0, height - padding);
      presentGradient.addColorStop(0, '#3b82f6');
      presentGradient.addColorStop(1, '#1d4ed8');
      
      ctx.fillStyle = presentGradient;
      ctx.fillRect(x, height - padding - presentHeight, barWidth * 0.8, presentHeight);

      // Absent bar (red)
      const absentHeight = (item.absent / maxValue) * chartHeight;
      const absentGradient = ctx.createLinearGradient(0, padding, 0, height - padding);
      absentGradient.addColorStop(0, '#ef4444');
      absentGradient.addColorStop(1, '#dc2626');
      
      ctx.fillStyle = absentGradient;
      ctx.fillRect(x + barWidth * 0.8 + 4, height - padding - absentHeight, barWidth * 0.8, absentHeight);

      // Day labels
      ctx.fillStyle = '#6b7280';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.day, x + barWidth / 2, height - padding + 20);
    });

    // Y-axis labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'right';
    
    for (let i = 0; i <= 5; i++) {
      const value = (100 / 5) * (5 - i);
      const y = padding + (chartHeight / 5) * i;
      ctx.fillText(`${value}%`, padding - 10, y + 4);
    }

  }, []);

  return (
    <div className="relative h-64 w-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}