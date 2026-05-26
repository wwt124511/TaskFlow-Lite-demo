import './App.css'

const stats = [
  { label: '今日待办', value: '12', detail: '4 项高优先级', tone: 'blue' },
  { label: '进行中', value: '8', detail: '跨 3 个项目', tone: 'green' },
  { label: '本周完成', value: '27', detail: '较上周 +18%', tone: 'amber' },
  { label: '逾期风险', value: '3', detail: '需要今天处理', tone: 'rose' },
]

const tasks = [
  {
    title: '整理自动化练习项目首页需求',
    project: 'TaskFlow Lite',
    owner: '王文涛',
    due: '今天 18:00',
    priority: '高',
    status: '进行中',
  },
  {
    title: '补充 Codex 项目执行规则',
    project: '项目初始化',
    owner: 'Codex',
    due: '今天 20:00',
    priority: '中',
    status: '待检查',
  },
  {
    title: '验证 Vite 构建输出',
    project: '前端基线',
    owner: 'Codex',
    due: '明天 10:00',
    priority: '低',
    status: '待开始',
  },
  {
    title: '设计任务筛选和分组交互',
    project: '首页体验',
    owner: '产品',
    due: '周五 17:30',
    priority: '中',
    status: '排期中',
  },
]

const projects = [
  { name: '项目初始化', progress: 92, meta: '8/9 项完成' },
  { name: '首页体验', progress: 64, meta: '7/11 项完成' },
  { name: '自动化练习', progress: 38, meta: '3/8 项完成' },
]

const activities = [
  '创建 React + TypeScript + Vite 项目',
  '安装 npm 依赖并生成 lockfile',
  '新增 AGENTS.md 和 AGENTS.zh.md',
  '准备首页假数据展示',
]

function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">TaskFlow Lite</p>
          <h1>任务工作台</h1>
        </div>
        <div className="user-chip" aria-label="当前工作区">
          <span>演示工作区</span>
          <strong>TF</strong>
        </div>
      </header>

      <section className="overview" aria-label="任务概览">
        {stats.map((item) => (
          <article className="metric-card" data-tone={item.tone} key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <p>{item.detail}</p>
          </article>
        ))}
      </section>

      <section className="content-grid">
        <article className="task-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Today</p>
              <h2>任务队列</h2>
            </div>
            <button type="button">新增任务</button>
          </div>

          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-row" key={task.title}>
                <div>
                  <h3>{task.title}</h3>
                  <p>
                    {task.project} · {task.owner}
                  </p>
                </div>
                <span className="priority">{task.priority}</span>
                <span>{task.due}</span>
                <strong>{task.status}</strong>
              </div>
            ))}
          </div>
        </article>

        <aside className="side-panel">
          <section className="panel-block">
            <div className="panel-heading compact">
              <div>
                <p className="eyebrow">Projects</p>
                <h2>项目进度</h2>
              </div>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <div className="project-item" key={project.name}>
                  <div>
                    <strong>{project.name}</strong>
                    <span>{project.meta}</span>
                  </div>
                  <div className="progress-track" aria-label={`${project.name} 进度`}>
                    <span style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="panel-block">
            <div className="panel-heading compact">
              <div>
                <p className="eyebrow">Activity</p>
                <h2>最近动态</h2>
              </div>
            </div>
            <ol className="activity-list">
              {activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ol>
          </section>
        </aside>
      </section>
    </main>
  )
}

export default App
