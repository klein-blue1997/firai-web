import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft,
  BarChart3,
  ClipboardList,
  Download,
  FileText,
  Leaf,
  LineChart,
  MapPin,
  Play,
  Sprout,
  Target,
  Trees,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart as ReLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import './styles.css';

const pages = ['home', 'stand', 'scenario', 'results', 'report'];

const initialStand = {
  province: '福建省',
  county: '南平市',
  age: 12,
  density: 120,
  dbh: 14.2,
  height: 15.8,
  siteClass: '良',
  seedling: '二代良种',
  provenance: '福建南平',
};

const scenarioPresets = [
  {
    id: 'none',
    title: '不间伐',
    subtitle: '保持当前密度自然生长',
    detail: '适合保守经营和短期蓄积保持。',
    icon: Trees,
  },
  {
    id: 'light',
    title: '轻度间伐',
    subtitle: '第15年保留90株/亩',
    detail: '温和释放生长空间，维持较高林分密度。',
    icon: Leaf,
  },
  {
    id: 'medium',
    title: '中度间伐',
    subtitle: '第15年保留70株/亩',
    detail: '兼顾胸径增长与蓄积产出。',
    icon: Sprout,
  },
  {
    id: 'large',
    title: '大径材经营',
    subtitle: '第15年保留70株/亩，第25年保留40株/亩',
    detail: '强化目标木培育，提高大径材比例。',
    icon: Target,
  },
];

const goals = ['培育大径材', '提高蓄积量', '平衡生长与收益', '保守经营'];

const dbhTrend = [
  { year: '当前', none: 14.2, light: 14.2, medium: 14.2, large: 14.2 },
  { year: '5年', none: 16.8, light: 17.4, medium: 17.8, large: 17.8 },
  { year: '10年', none: 19.1, light: 20.3, medium: 21.1, large: 21.1 },
  { year: '15年', none: 21.0, light: 22.9, medium: 24.2, large: 24.2 },
  { year: '20年', none: 22.7, light: 25.4, medium: 27.1, large: 29.3 },
];

const dbhDistribution = [
  { className: '16-18', stems: 8 },
  { className: '18-20', stems: 15 },
  { className: '20-22', stems: 24 },
  { className: '22-24', stems: 30 },
  { className: '24-26', stems: 36 },
  { className: '26-28', stems: 42 },
  { className: '28-30', stems: 31 },
  { className: '30+', stems: 18 },
];

const comparison = [
  { name: '不间伐', dbh: '22.7 cm', volume: '16.8 m³/亩', large: '18%', risk: '高密度竞争' },
  { name: '轻度间伐', dbh: '25.4 cm', volume: '17.6 m³/亩', large: '31%', risk: '风险较低' },
  { name: '中度间伐', dbh: '27.1 cm', volume: '18.3 m³/亩', large: '42%', risk: '综合最优' },
  { name: '大径材经营', dbh: '29.3 cm', volume: '17.9 m³/亩', large: '57%', risk: '前期收益延后' },
];

function App() {
  const [page, setPage] = useState('home');
  const [stand, setStand] = useState(initialStand);
  const [scenario, setScenario] = useState('medium');
  const [goal, setGoal] = useState('平衡生长与收益');

  const activeStep = pages.indexOf(page);

  const recommended = useMemo(() => {
    if (goal === '培育大径材') return '大径材经营';
    if (goal === '提高蓄积量') return '中度间伐';
    if (goal === '保守经营') return '轻度间伐';
    return '中度间伐';
  }, [goal]);

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      <Header page={page} activeStep={activeStep} setPage={setPage} />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {page === 'home' && <Home onStart={() => setPage('stand')} />}
        {page === 'stand' && (
          <StandInput
            stand={stand}
            setStand={setStand}
            onBack={() => setPage('home')}
            onNext={() => setPage('scenario')}
          />
        )}
        {page === 'scenario' && (
          <ScenarioDesign
            scenario={scenario}
            setScenario={setScenario}
            goal={goal}
            setGoal={setGoal}
            onBack={() => setPage('stand')}
            onRun={() => setPage('results')}
          />
        )}
        {page === 'results' && (
          <Results
            stand={stand}
            recommended={recommended}
            onBack={() => setPage('scenario')}
            onReport={() => setPage('report')}
          />
        )}
        {page === 'report' && (
          <Report stand={stand} goal={goal} recommended={recommended} onBack={() => setPage('results')} />
        )}
      </main>
    </div>
  );
}

function Header({ page, activeStep, setPage }) {
  const steps = [
    { id: 'stand', label: '样地' },
    { id: 'scenario', label: '方案' },
    { id: 'results', label: '结果' },
    { id: 'report', label: '报告' },
  ];

  return (
    <header className="border-b border-forest-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <button className="flex items-center gap-3 text-left" onClick={() => setPage('home')}>
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-forest-800 text-white">
              <Trees size={24} />
            </span>
            <span>
              <span className="block text-lg font-semibold text-forest-900">杉木智林 FirAI</span>
              <span className="block text-sm text-slate-500">生长模拟与经营决策</span>
            </span>
          </button>
          {page !== 'home' && (
            <nav className="hidden items-center gap-2 md:flex">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => index + 1 <= activeStep && setPage(step.id)}
                  className={`h-9 rounded-lg px-4 text-sm font-medium ${
                    page === step.id
                      ? 'bg-forest-800 text-white'
                      : index + 1 < activeStep
                        ? 'bg-forest-50 text-forest-800'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {step.label}
                </button>
              ))}
            </nav>
          )}
        </div>
        {page !== 'home' && (
          <div className="grid grid-cols-4 gap-2 md:hidden">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => index + 1 <= activeStep && setPage(step.id)}
                className={`h-2 rounded-full ${
                  index + 1 <= activeStep ? 'bg-forest-700' : 'bg-slate-200'
                }`}
                aria-label={step.label}
              />
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

function Home({ onStart }) {
  const cards = [
    { icon: ClipboardList, title: '样地建档', text: '录入林龄、密度、胸径、树高、立地与种苗来源。' },
    { icon: Target, title: '方案设计', text: '快速比较不间伐、轻度、中度和大径材经营方案。' },
    { icon: LineChart, title: '生长预测', text: '展示胸径变化、胸径分布和关键经营指标。' },
    { icon: FileText, title: '经营报告', text: '形成面向林业经营者的静态建议报告。' },
  ];

  return (
    <section className="overflow-hidden rounded-none bg-white shadow-soft md:rounded-lg">
      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex min-h-[520px] flex-col justify-center bg-forest-900 px-6 py-12 text-white sm:px-10 lg:px-14">
          <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-lg bg-white/12">
            <Trees size={34} />
          </div>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">杉木智林 FirAI</h1>
          <p className="mt-5 max-w-2xl text-xl text-forest-100">杉木人工林生长与经营决策支持系统</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onStart}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-base font-semibold text-forest-900 shadow-sm transition hover:bg-forest-50"
            >
              <Play size={19} />
              新建模拟
            </button>
          </div>
        </div>
        <div className="grid gap-4 bg-forest-50 p-5 sm:grid-cols-2 sm:p-8">
          {cards.map((card) => (
            <article key={card.title} className="rounded-lg border border-forest-100 bg-white p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-forest-100 text-forest-800">
                <card.icon size={22} />
              </div>
              <h2 className="text-lg font-semibold text-forest-950">{card.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StandInput({ stand, setStand, onBack, onNext }) {
  const update = (key, value) => setStand((current) => ({ ...current, [key]: value }));

  return (
    <PageShell
      icon={MapPin}
      title="样地信息输入"
      subtitle="输入杉木人工林当前状态，用于生成演示预测结果。"
      actions={<NavActions onBack={onBack} onNext={onNext} nextLabel="下一步" />}
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <Field label="省份">
          <input value={stand.province} onChange={(e) => update('province', e.target.value)} className="input" />
        </Field>
        <Field label="市县">
          <input value={stand.county} onChange={(e) => update('county', e.target.value)} className="input" />
        </Field>
        <Field label="林龄">
          <input type="number" value={stand.age} onChange={(e) => update('age', e.target.value)} className="input" />
        </Field>
        <Field label="当前保留株数" unit="株/亩">
          <input type="number" value={stand.density} onChange={(e) => update('density', e.target.value)} className="input" />
        </Field>
        <Field label="平均胸径" unit="cm">
          <input type="number" step="0.1" value={stand.dbh} onChange={(e) => update('dbh', e.target.value)} className="input" />
        </Field>
        <Field label="优势木树高" unit="m">
          <input type="number" step="0.1" value={stand.height} onChange={(e) => update('height', e.target.value)} className="input" />
        </Field>
        <Field label="立地等级">
          <select value={stand.siteClass} onChange={(e) => update('siteClass', e.target.value)} className="input">
            {['优', '良', '中', '差'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </Field>
        <Field label="种苗来源">
          <select value={stand.seedling} onChange={(e) => update('seedling', e.target.value)} className="input">
            {['普通苗', '一代良种', '二代良种', '三代良种', '无性系', '不清楚'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </Field>
        <Field label="种源">
          <select value={stand.provenance} onChange={(e) => update('provenance', e.target.value)} className="input">
            {['广西融水', '贵州锦屏', '福建南平', '湖南会同', '江西上饶', '浙江龙泉', '不清楚'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </Field>
      </div>
    </PageShell>
  );
}

function ScenarioDesign({ scenario, setScenario, goal, setGoal, onBack, onRun }) {
  return (
    <PageShell
      icon={Target}
      title="间伐方案设计"
      subtitle="选择预设间伐路径和经营目标，作为模拟结果展示的输入。"
      actions={<NavActions onBack={onBack} onNext={onRun} nextLabel="开始模拟" nextIcon={Play} />}
    >
      <div className="grid gap-4 lg:grid-cols-4">
        {scenarioPresets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => setScenario(preset.id)}
            className={`rounded-lg border p-5 text-left transition ${
              scenario === preset.id
                ? 'border-forest-700 bg-forest-50 ring-2 ring-forest-200'
                : 'border-slate-200 bg-white hover:border-forest-300'
            }`}
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-forest-100 text-forest-800">
              <preset.icon size={22} />
            </div>
            <h2 className="font-semibold text-slate-950">{preset.title}</h2>
            <p className="mt-2 min-h-12 text-sm font-medium leading-6 text-forest-800">{preset.subtitle}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{preset.detail}</p>
          </button>
        ))}
      </div>
      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold text-slate-950">经营目标</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {goals.map((item) => (
            <button
              key={item}
              onClick={() => setGoal(item)}
              className={`h-12 rounded-lg border px-4 text-sm font-medium ${
                goal === item ? 'border-forest-700 bg-forest-800 text-white' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function Results({ stand, recommended, onBack, onReport }) {
  const metrics = [
    { label: '20年后平均胸径', value: '27.1 cm', icon: LineChart },
    { label: '众数胸径', value: '26-28 cm', icon: BarChart3 },
    { label: '蓄积量', value: '18.3 m³/亩', icon: Trees },
    { label: '大径材比例', value: '42%', icon: Target },
  ];

  return (
    <PageShell
      icon={BarChart3}
      title="模拟结果"
      subtitle={`${stand.province}${stand.county}，当前密度 ${stand.density} 株/亩，推荐方案：${recommended}`}
      actions={<NavActions onBack={onBack} onNext={onReport} nextLabel="查看报告" nextIcon={FileText} />}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{metric.label}</span>
              <metric.icon className="text-forest-700" size={20} />
            </div>
            <strong className="mt-3 block text-2xl font-semibold text-slate-950">{metric.value}</strong>
          </article>
        ))}
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ChartCard title="平均胸径变化">
          <ResponsiveContainer width="100%" height={300}>
            <ReLineChart data={dbhTrend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" />
              <YAxis unit=" cm" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="none" name="不间伐" stroke="#64748b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="light" name="轻度间伐" stroke="#65a30d" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="medium" name="中度间伐" stroke="#15803d" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="large" name="大径材经营" stroke="#0f766e" strokeWidth={2} dot={false} />
            </ReLineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="胸径分布">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dbhDistribution} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="className" />
              <YAxis unit=" 株" />
              <Tooltip />
              <Bar dataKey="stems" name="株数" fill="#23723f" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-900">
        当前结果为前端演示数据，尚未调用 SORTIE 模型。后续接入后端后，“开始模拟”将提交样地与间伐方案，由后端生成 SORTIE 输入文件、运行模型并返回真实结果。
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold">方案对比表</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-forest-50 text-forest-900">
              <tr>
                <th className="px-5 py-3 font-semibold">方案</th>
                <th className="px-5 py-3 font-semibold">20年后平均胸径</th>
                <th className="px-5 py-3 font-semibold">蓄积量</th>
                <th className="px-5 py-3 font-semibold">大径材比例</th>
                <th className="px-5 py-3 font-semibold">经营提示</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.name} className="border-t border-slate-100">
                  <td className="px-5 py-4 font-medium text-slate-950">{row.name}</td>
                  <td className="px-5 py-4">{row.dbh}</td>
                  <td className="px-5 py-4">{row.volume}</td>
                  <td className="px-5 py-4">{row.large}</td>
                  <td className="px-5 py-4">{row.risk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageShell>
  );
}

function Report({ stand, goal, recommended, onBack }) {
  return (
    <PageShell
      icon={FileText}
      title="经营建议报告"
      subtitle="基于当前输入与预设演示数据生成的静态报告。"
      actions={
        <div className="flex flex-col gap-3 sm:flex-row">
          <button onClick={onBack} className="btn-secondary">
            <ArrowLeft size={18} />
            返回结果
          </button>
          <button onClick={() => alert('当前原型暂未接入 PDF 导出。')} className="btn-primary">
            <Download size={18} />
            导出PDF
          </button>
        </div>
      }
    >
      <article className="rounded-lg border border-slate-200 bg-white p-6 leading-7 sm:p-8">
        <div className="border-b border-slate-200 pb-5">
          <h2 className="text-2xl font-semibold text-forest-950">杉木人工林经营建议</h2>
          <p className="mt-2 text-slate-600">
            样地位置：{stand.province}{stand.county}；林龄：{stand.age} 年；当前密度：{stand.density} 株/亩；平均胸径：{stand.dbh} cm。
          </p>
        </div>
        <section className="mt-6">
          <h3 className="text-lg font-semibold text-slate-950">综合判断</h3>
          <p className="mt-2 text-slate-700">
            在当前立地等级为“{stand.siteClass}”、种苗来源为“{stand.seedling}”的条件下，系统建议优先采用“{recommended}”方案。
            该方案与“{goal}”目标匹配度较高，可在保持合理蓄积量的同时改善目标木生长空间。
          </p>
        </section>
        <section className="mt-6 grid gap-4 md:grid-cols-3">
          <ReportPoint title="密度调控" text="建议在关键生长期控制林分竞争，间伐后密度单位统一按株/亩记录。" />
          <ReportPoint title="目标木培育" text="优先保留干形通直、冠幅协调、病虫害风险低的优势木和亚优势木。" />
          <ReportPoint title="持续监测" text="每3至5年复测胸径、树高、枯损和郁闭度，并据此修正经营方案。" />
        </section>
        <section className="mt-6 rounded-lg bg-forest-50 p-5">
          <h3 className="text-lg font-semibold text-forest-950">推荐结论</h3>
          <p className="mt-2 text-forest-900">
            演示预测显示，推荐方案在20年后可达到约 27.1 cm 平均胸径、18.3 m³/亩蓄积量和 42% 大径材比例。
            本结果用于前端原型展示，正式应用时应接入实测样地数据和生长模型后再用于生产决策。
          </p>
        </section>
      </article>
    </PageShell>
  );
}

function PageShell({ icon: Icon, title, subtitle, actions, children }) {
  return (
    <section>
      <div className="mb-5 flex flex-col justify-between gap-4 rounded-lg border border-forest-100 bg-white p-5 shadow-sm md:flex-row md:items-center">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-forest-100 text-forest-800">
            <Icon size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
            <p className="mt-1 text-sm leading-6 text-slate-600">{subtitle}</p>
          </div>
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

function Field({ label, unit, children }) {
  return (
    <label className="block rounded-lg border border-slate-200 bg-white p-4">
      <span className="mb-2 flex items-center justify-between gap-3 text-sm font-medium text-slate-700">
        {label}
        {unit && <span className="rounded-md bg-forest-50 px-2 py-1 text-xs text-forest-800">{unit}</span>}
      </span>
      {children}
    </label>
  );
}

function NavActions({ onBack, onNext, nextLabel, nextIcon: NextIcon }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button onClick={onBack} className="btn-secondary">
        <ArrowLeft size={18} />
        返回
      </button>
      <button onClick={onNext} className="btn-primary">
        {NextIcon && <NextIcon size={18} />}
        {nextLabel}
      </button>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <h2 className="mb-4 text-base font-semibold text-slate-950">{title}</h2>
      {children}
    </section>
  );
}

function ReportPoint({ title, text }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <h4 className="font-semibold text-slate-950">{title}</h4>
      <p className="mt-2 text-sm text-slate-600">{text}</p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
