import Link from 'next/link';

const starters = [
  { name: 'Explorer', ages: '7–10', color: 'green', symbol: '01', skill: 'Tell a robot what to do', detail: 'Give a little robot instructions, watch it move, and fix a step if it gets stuck.', link: '/student/missions/story/robot', button: 'Play the robot lesson' },
  { name: 'Creator', ages: '11–14', color: 'gold', symbol: '02', skill: 'Catch a made-up fact', detail: 'Write a better prompt and check a poster against its source in five minutes.', link: '/student/missions/poster/try', button: 'Try the poster practice' },
  { name: 'Innovator', ages: '15–18', color: 'lavender', symbol: '03', skill: 'Build a tiny classifier', detail: 'Make a rule that sorts shapes, test it, and explain where it can go wrong.', link: '/student/missions/python-rule', button: 'Try a classifier mission' },
] as const;

export default function DashboardPreview() {
  return (
    <div className="zk">
      <header className="zk-hero">
        <div>
          <p className="zk-eyebrow">ZIRO AI PATASHALA · STUDENT PREVIEW</p>
          <h1>What will you<br />make today?</h1>
          <p>Start with an activity that feels right for you. Try it, see what happens, and make it better.</p>
          <a className="zk-button" href="#choose-a-mission">Choose an activity <span aria-hidden="true">↓</span></a>
        </div>
        <div className="zk-steps" aria-label="How activities work">
          <div><span aria-hidden="true">01</span><p><strong>Pick it.</strong> Choose a challenge.</p></div>
          <div><span aria-hidden="true">02</span><p><strong>Try it.</strong> Make something small.</p></div>
          <div><span aria-hidden="true">03</span><p><strong>Check it.</strong> What would you change?</p></div>
        </div>
      </header>
      <section id="choose-a-mission" className="zk-starters" aria-labelledby="zk-starter-title">
        <p className="zk-eyebrow">THREE WAYS TO START</p>
        <h2 id="zk-starter-title">Pick your next challenge</h2>
        <p className="zk-instruction">The ages are a guide. You can explore any track without telling us your age.</p>
        <div className="zk-grid">
          {starters.map(item => (
            <article className="zk-card" data-color={item.color} key={item.name}>
              <div className="zk-card-top"><span className="zk-step" aria-hidden="true">{item.symbol}</span><span className="zk-age">Ages {item.ages}</span></div>
              <p className="zk-eyebrow">{item.name}</p>
              <h3>{item.skill}</h3>
              <p>{item.detail}</p>
              <Link href={item.link} className="zk-link">{item.button} <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>
      <aside className="zk-private" aria-labelledby="zk-private-title">
        <div><h2 id="zk-private-title">Keep your real details private</h2><p>Use made-up names and examples. Don’t enter your name, school, or photos. This preview doesn’t save your work.</p></div>
        <Link href="/student/paths" className="zk-link">Browse all learning paths <span aria-hidden="true">→</span></Link>
      </aside>
    </div>
  );
}
