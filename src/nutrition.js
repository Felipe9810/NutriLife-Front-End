export const DAILY_GOAL = 2000
export const INITIAL_MEALS = [
  { id: 1, name: 'Café da manhã', time: '08:15', description: 'Iogurte, granola e frutas', calories: 385, protein: 19, carbs: 54, fat: 11, icon: 'sunrise', color: 'blue' },
  { id: 2, name: 'Almoço', time: '12:40', description: 'Frango grelhado, arroz e salada', calories: 620, protein: 42, carbs: 68, fat: 18, icon: 'sun', color: 'lime' },
  { id: 3, name: 'Lanche da tarde', time: '16:10', description: 'Banana com pasta de amendoim', calories: 245, protein: 8, carbs: 31, fat: 11, icon: 'coffee', color: 'peach' },
]

export function readMeals() {
  try {
    const saved = localStorage.getItem('nutrilife-meals')
    return saved ? JSON.parse(saved) : INITIAL_MEALS
  } catch { return INITIAL_MEALS }
}

export function saveMeals(meals) {
  localStorage.setItem('nutrilife-meals', JSON.stringify(meals))
}

export function totalOf(meals, key) {
  return meals.reduce((sum, meal) => sum + Number(meal[key] || 0), 0)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(value)
}
