import { Doughnut, Line } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler)

export function CalorieChart({ consumed, goal }) {
  const remaining = Math.max(goal - consumed, 0)
  return <Doughnut data={{ labels: ['Consumido', 'Restante'], datasets: [{ data: [Math.min(consumed, goal), remaining], backgroundColor: ['#b5d888', '#e9eee3'], borderWidth: 0, hoverOffset: 3, borderRadius: 8, spacing: 3 }] }} options={{ cutout: '79%', rotation: -120, circumference: 300, plugins: { legend: { display: false }, tooltip: { enabled: true } } }} />
}

export function ActivityChart() {
  return <Line data={{ labels: ['08h', '10h', '12h', '14h', '16h', '18h', '20h'], datasets: [
    { data: [18, 34, 28, 55, 42, 65, 52], borderColor: '#c6ed79', borderWidth: 2.5, tension: .45, pointRadius: 0, fill: false },
    { data: [33, 24, 40, 30, 57, 38, 47], borderColor: '#77d6c0', borderWidth: 2.5, tension: .45, pointRadius: 0, fill: false },
  ] }} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false, min: 0, max: 75 } }, elements: { line: { capBezierPoints: true } } }} />
}
