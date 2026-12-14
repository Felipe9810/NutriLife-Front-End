import { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowDownRight, ArrowRight, Bell, CalendarDays, ChevronDown, CircleHelp, Coffee, Flame, Home, Leaf, Menu, MessageCircle, Plus, Search, Settings2, SlidersHorizontal, Sparkles, Sunrise, Sun, Target, Trash2, Utensils, X } from 'lucide-react'
import { ActivityChart, CalorieChart } from './Charts.jsx'
import { DAILY_GOAL, formatNumber, readMeals, saveMeals, totalOf } from './nutrition.js'

const navItems = [
  { label: 'Visão geral', icon: Home }, { label: 'Meu diário', icon: CalendarDays }, { label: 'Progresso', icon: Activity }, { label: 'Planos', icon: Target },
]
const macroInfo = [
  { key: 'carbs', name: 'Carboidratos', short: 'Carbo', color: 'aqua', target: 250 },
  { key: 'protein', name: 'Proteínas', short: 'Proteína', color: 'yellow', target: 120 },
  { key: 'fat', name: 'Gorduras', short: 'Gorduras', color: 'green', target: 65 },
]
const mealIcons = { sunrise: Sunrise, sun: Sun, coffee: Coffee }

function App() {
  const [meals, setMeals] = useState(readMeals)
  const [modalOpen, setModalOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Visão geral')
  const [query, setQuery] = useState('')
  const [goal, setGoal] = useState(DAILY_GOAL)
  const [goalOpen, setGoalOpen] = useState(false)
  const [goalDraft, setGoalDraft] = useState(DAILY_GOAL)
  const [toast, setToast] = useState('')

  useEffect(() => saveMeals(meals), [meals])
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 2600); return () => clearTimeout(timer) }, [toast])

  const totals = useMemo(() => ({ calories: totalOf(meals, 'calories'), protein: totalOf(meals, 'protein'), carbs: totalOf(meals, 'carbs'), fat: totalOf(meals, 'fat') }), [meals])
  const filteredMeals = meals.filter(meal => `${meal.name} ${meal.description}`.toLowerCase().includes(query.toLowerCase()))
  const remaining = Math.max(goal - totals.calories, 0)
  const percentage = Math.min(Math.round((totals.calories / goal) * 100), 100)

  function addMeal(meal) { setMeals(current => [...current, { ...meal, id: Date.now() }]); setModalOpen(false); setToast('Refeição adicionada ao seu diário!') }
  function removeMeal(id) { setMeals(current => current.filter(meal => meal.id !== id)); setToast('Refeição removida do diário.') }
  function saveGoal(event) { event.preventDefault(); setGoal(Math.max(500, Number(goalDraft) || DAILY_GOAL)); setGoalOpen(false); setToast('Sua meta diária foi atualizada.') }

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#inicio" aria-label="NutriLife início"><span className="brand-mark"><Leaf size={18} /></span><span>nutri<span>life</span></span></a>
      <span className="nav-caption">MENU</span>
      <nav className="main-nav" aria-label="Navegação principal">{navItems.map(({ label, icon: Icon }) => <button key={label} className={`nav-link ${activeNav === label ? 'active' : ''}`} onClick={() => setActiveNav(label)}><Icon size={19} strokeWidth={1.8} /><span>{label}</span>{label === 'Meu diário' && <span className="nav-dot" />}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-icon"><CircleHelp size={18} /></span><strong>Precisa de ajuda?</strong><p>Estamos aqui para você.</p><button onClick={() => setToast('Em breve: central de ajuda NutriLife.')}>Falar com a gente <ArrowRight size={14} /></button></div><button className="profile"><div className="avatar">M</div><span className="profile-copy"><strong>Mariana Costa</strong><small>Plano Essencial</small></span><ChevronDown size={16} /></button></div>
    </aside>

    <main className="main-content" id="inicio">
      <header className="topbar"><div><div className="eyebrow"><span className="eyebrow-dot" /> SEGUNDA-FEIRA, 24 DE JUNHO</div><h1>Olá, Mariana <span className="wave">✳</span></h1><p className="subtitle">Pequenas escolhas, grandes mudanças. <span>Você está indo muito bem!</span></p></div><div className="top-actions"><label className="search-box"><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar refeição..." aria-label="Buscar refeição" /><SlidersHorizontal size={17} className="search-filter" /></label><button className="icon-button notification" aria-label="Notificações" onClick={() => setToast('Você está em dia com suas notificações!')}><Bell size={19} /><i /></button><button className="mobile-menu" aria-label="Abrir menu"><Menu size={20} /></button></div></header>

      <section className="top-grid" aria-label="Resumo do dia">
        <article className="challenge-card"><div className="challenge-copy"><span className="pill"><Sparkles size={13} /> DESAFIO DA SEMANA</span><h2>Mais cor<br />no seu prato.</h2><p>Inclua 5 cores diferentes<br />na sua alimentação hoje.</p><button onClick={() => setToast('Desafio iniciado! Conte as cores do seu prato hoje.')}>Ver desafio <ArrowRight size={15} /></button><div className="challenge-progress"><span><i /><i /><i /><i /><i /></span><small>2 de 5 cores</small></div></div><div className="produce-art" aria-hidden="true"><span className="produce-circle circle-one" /><span className="produce-circle circle-two" /><span className="produce-leaf leaf-one">✦</span><span className="produce-leaf leaf-two">✦</span><span className="produce-text">fresh<br />& happy</span></div><div className="challenge-scribble" aria-hidden="true">✳</div></article>
        <article className="activity-card"><div className="activity-head"><div><span className="card-kicker">SEU RITMO</span><h2>Atividade diária</h2></div><button className="more-button" aria-label="Mais sobre atividade" onClick={() => setToast('Seu ritmo está crescendo. Continue assim!')}>···</button></div><div className="activity-number">625 <span>kcal ativas</span></div><div className="activity-chart"><ActivityChart /></div><div className="activity-foot"><span><i className="legend-lime" />Hoje</span><span><i className="legend-mint" />Média semanal</span><span className="trend"><ArrowDownRight size={14} /> +12%</span></div></article>
      </section>

      <section className="content-grid">
        <div className="left-column">
          <div className="section-heading"><div><span className="card-kicker">SEU DIA EM NÚMEROS</span><h2>Resumo nutricional</h2></div><button className="date-select" onClick={() => setToast('Exibindo o resumo de hoje.')}><CalendarDays size={16} /> Hoje <ChevronDown size={14} /></button></div>
          <div className="summary-card"><div className="summary-top"><div><span className="muted-label">Calorias consumidas</span><div className="calorie-total">{formatNumber(totals.calories)} <span>kcal</span></div></div><div className="goal-tag"><Target size={14} /> Meta {formatNumber(goal)}</div></div><div className="calorie-track"><span style={{ width: `${percentage}%` }} /></div><div className="calorie-caption"><span><b>{percentage}%</b> da meta diária</span><span>{formatNumber(remaining)} kcal restantes</span></div><div className="summary-divider"/><div className="macro-list">{macroInfo.map(item => { const value = totals[item.key]; const pct = Math.min(Math.round(value / item.target * 100), 100); return <div className="macro-row" key={item.key}><div className={`macro-icon ${item.color}`}>{item.key === 'carbs' ? '◒' : item.key === 'protein' ? '✳' : '◌'}</div><div className="macro-info"><div className="macro-label"><span>{item.name}</span><strong>{formatNumber(value)} <small>g</small></strong></div><div className="macro-track"><span className={item.color} style={{ width: `${pct}%` }} /></div></div><span className="macro-percent">{pct}%</span></div> })}</div></div>

          <section className="meals-section"><div className="section-heading meals-heading"><div><span className="card-kicker">ALIMENTAÇÃO</span><h2>Suas refeições <span className="meal-count">{meals.length.toString().padStart(2, '0')}</span></h2></div><button className="text-link" onClick={() => setActiveNav('Meu diário')}>Ver diário <ArrowRight size={15} /></button></div><div className="meal-list">{filteredMeals.length ? filteredMeals.map(meal => { const Icon = mealIcons[meal.icon] || Utensils; return <article className={`meal-card ${meal.color || 'blue'}`} key={meal.id}><div className="meal-icon"><Icon size={20} /></div><div className="meal-details"><div className="meal-title-line"><h3>{meal.name}</h3><span className="meal-time">{meal.time}</span></div><p>{meal.description}</p><div className="meal-macros"><span>{meal.protein}g <small>prot.</small></span><i /> <span>{meal.carbs}g <small>carb.</small></span><i /> <span>{meal.fat}g <small>gord.</small></span></div></div><div className="meal-calories"><strong>{formatNumber(meal.calories)}</strong><small>kcal</small></div><button className="remove-meal" aria-label={`Remover ${meal.name}`} onClick={() => removeMeal(meal.id)}><Trash2 size={15} /></button></article> }) : <div className="empty-state"><Search size={20} /><p>Nenhuma refeição encontrada.</p></div>}</div><button className="add-meal" onClick={() => setModalOpen(true)}><span><Plus size={17} /></span> Adicionar refeição</button></section>
        </div>

        <aside className="right-column"><article className="goal-card"><div className="goal-heading"><div><span className="card-kicker">ACOMPANHAMENTO</span><h2>Meta de calorias</h2></div><button className="more-button light-more" aria-label="Editar meta" onClick={() => { setGoalDraft(goal); setGoalOpen(true) }}>···</button></div><div className="donut-wrap"><CalorieChart consumed={totals.calories} goal={goal} /><div className="donut-center"><span className="donut-symbol"><Flame size={17} fill="currentColor" /></span><strong>{formatNumber(totals.calories)}</strong><small>de {formatNumber(goal)} kcal</small></div><span className="donut-marker" /></div><div className="goal-status"><span className="status-icon"><Target size={16} /></span><div><strong>{remaining > 0 ? `${formatNumber(remaining)} kcal` : 'Meta atingida!'}</strong><small>{remaining > 0 ? 'para alcançar sua meta' : 'parabéns pelo seu foco'}</small></div><span className="goal-percent">{percentage}%</span></div><button className="goal-edit" onClick={() => { setGoalDraft(goal); setGoalOpen(true) }}>Ajustar minha meta <ArrowRight size={15} /></button></article>
          <article className="water-card"><div className="water-bg"><span className="water-orb orb-a"/><span className="water-orb orb-b"/><span className="water-orb orb-c"/><span className="water-label">H₂O</span></div><div className="water-content"><span className="card-kicker">HIDRATAÇÃO</span><h2>Um gole de<br />cada vez.</h2><p>Seu corpo agradece<br />cada copo de água.</p><button onClick={() => setToast('Mais um copo de água registrado! 💧')}>Registrar água <Plus size={15} /></button></div><span className="water-counter">6 <small>/ 8 copos</small></span></article>
          <div className="tip-card"><span className="tip-icon"><MessageCircle size={17} /></span><div><strong>Dica do dia</strong><p>Comer devagar ajuda a perceber quando você está satisfeito.</p></div></div>
        </aside>
      </section>
      <footer className="footer"><span>© 2024 NutriLife</span><span>Feito com carinho para uma vida mais leve <span className="footer-heart">♥</span></span><button onClick={() => setToast('Preferências disponíveis em breve.')}>Configurações <Settings2 size={13} /></button></footer>
    </main>

    {modalOpen && <MealModal onClose={() => setModalOpen(false)} onSave={addMeal} />}
    {goalOpen && <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && setGoalOpen(false)}><form className="modal goal-modal" onSubmit={saveGoal}><div className="modal-heading"><div><span className="card-kicker">PERSONALIZE</span><h2>Sua meta diária</h2></div><button type="button" className="close-button" onClick={() => setGoalOpen(false)} aria-label="Fechar"><X size={19} /></button></div><p className="modal-intro">Ajuste sua meta de calorias para acompanhar o seu ritmo.</p><label className="field-label">Meta de calorias <span>kcal por dia</span><input autoFocus type="number" min="500" step="50" value={goalDraft} onChange={event => setGoalDraft(event.target.value)} required /></label><button className="submit-button" type="submit">Salvar meta <ArrowRight size={16} /></button></form></div>}
    {toast && <div className="toast" role="status"><span>✓</span>{toast}<button onClick={() => setToast('')} aria-label="Fechar aviso"><X size={15} /></button></div>}
  </div>
}

function MealModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name: 'Lanche', time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), food: '', grams: '', kcal100: '', protein100: '', carbs100: '', fat100: '' })
  function update(event) { setForm(current => ({ ...current, [event.target.name]: event.target.value })) }
  const factor = Number(form.grams || 0) / 100
  const calculated = { calories: Math.round(Number(form.kcal100 || 0) * factor), protein: Number((Number(form.protein100 || 0) * factor).toFixed(1)), carbs: Number((Number(form.carbs100 || 0) * factor).toFixed(1)), fat: Number((Number(form.fat100 || 0) * factor).toFixed(1)) }
  function submit(event) { event.preventDefault(); onSave({ ...calculated, name: form.name, time: form.time, description: `${form.food} (${form.grams} g)`, icon: form.name.toLowerCase().includes('café') ? 'coffee' : 'sun', color: 'blue' }) }
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><form className="modal" onSubmit={submit}><div className="modal-heading"><div><span className="card-kicker">DIÁRIO ALIMENTAR</span><h2>Nova refeição</h2></div><button type="button" className="close-button" onClick={onClose} aria-label="Fechar"><X size={19} /></button></div><p className="modal-intro">Informe a porção e os dados nutricionais por 100 g para calcular os nutrientes consumidos.</p><div className="form-grid"><label className="field-label full-field">Nome da refeição<select name="name" value={form.name} onChange={update}><option>Café da manhã</option><option>Almoço</option><option>Lanche</option><option>Lanche da tarde</option><option>Jantar</option><option>Ceia</option></select></label><label className="field-label">Horário<input name="time" type="time" value={form.time} onChange={update} required /></label><label className="field-label">Alimento<input name="food" placeholder="Ex.: banana" value={form.food} onChange={update} required /></label><label className="field-label">Quantidade <span>gramas</span><input name="grams" type="number" min="1" step="1" placeholder="Ex.: 120" value={form.grams} onChange={update} required /></label><label className="field-label">Calorias <span>kcal / 100 g</span><input name="kcal100" type="number" min="0" step="any" placeholder="Ex.: 89" value={form.kcal100} onChange={update} required /></label><label className="field-label">Proteínas <span>g / 100 g</span><input name="protein100" type="number" min="0" step="any" placeholder="0" value={form.protein100} onChange={update} required /></label><label className="field-label">Carboidratos <span>g / 100 g</span><input name="carbs100" type="number" min="0" step="any" placeholder="0" value={form.carbs100} onChange={update} required /></label><label className="field-label">Gorduras <span>g / 100 g</span><input name="fat100" type="number" min="0" step="any" placeholder="0" value={form.fat100} onChange={update} required /></label></div><div className="calculated-preview"><span>Esta porção</span><strong>{calculated.calories} kcal</strong><i>{calculated.protein} g proteína</i><i>{calculated.carbs} g carboidratos</i><i>{calculated.fat} g gorduras</i></div><button className="submit-button" type="submit">Salvar refeição <ArrowRight size={16} /></button></form></div>
}

export default App
