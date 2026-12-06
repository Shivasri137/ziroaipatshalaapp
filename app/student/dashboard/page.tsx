import { StudentBadge, StudentCard } from '../../../components/student/ui';
const paths=[
  {name:'Explorer',age:'7–10',description:'Discover AI through visual activities and stories.'},
  {name:'Creator',age:'11–14',description:'Explore prompts, data and creative AI projects.'},
  {name:'Innovator',age:'15–18',description:'Learn programming, machine learning and AI applications.'},
];
export default function StudentDashboard(){
  return <>
    <section className="zs-hero"><StudentBadge>LEARN · BUILD · LAUNCH</StudentBadge><h1>Welcome, young innovator!</h1><p>Your AI learning journey starts here.</p><a className="zs-button" href="#learning-paths">Explore learning paths</a></section>
    <section aria-labelledby="overview-title"><h2 id="overview-title">Your learning overview</h2><div className="zs-grid">
      {['My courses','Missions','Achievements'].map(title=><StudentCard key={title}><h3>{title}</h3><p className="zs-metric">—</p><p>Available after account integration.</p></StudentCard>)}
    </div></section>
    <section id="learning-paths" aria-labelledby="paths-title"><h2 id="paths-title">Explore learning paths</h2><div className="zs-grid">
      {paths.map(path=><StudentCard key={path.name}><StudentBadge>Ages {path.age}</StudentBadge><h3>ZIRO {path.name}</h3><p>{path.description}</p><p className="zs-muted">Curriculum coming in a later milestone.</p></StudentCard>)}
    </div></section>
  </>;
}
