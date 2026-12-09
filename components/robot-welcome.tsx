import styles from './robot-welcome.module.css';

function Robot({ waiting }: { waiting?: boolean }) {
  return <svg className={waiting ? styles.waiting : styles.wave} viewBox="0 0 112 104" fill="none" aria-hidden="true" focusable="false">
    <path d="M16 76h80" stroke="#DDECDD" strokeWidth="5" strokeLinecap="round"/>
    <g className={styles.robot}>
      <path d="M54 24V12" stroke="#163A30" strokeWidth="4" strokeLinecap="round"/><circle cx="54" cy="11" r="5" fill="#F6CF79" stroke="#163A30" strokeWidth="2"/>
      <rect x="19" y="24" width="70" height="49" rx="18" fill="#BDE4AA" stroke="#163A30" strokeWidth="4"/>
      <rect x="28" y="32" width="52" height="31" rx="12" fill="#163A30"/>
      <circle cx="43" cy="46" r="3.5" fill="#FFF8E6"/><circle cx="65" cy="46" r="3.5" fill="#FFF8E6"/>
      <path d="M49 53q5 6 10 0" stroke="#F6CF79" strokeWidth="2.5" strokeLinecap="round"/>
      <g className={styles.arm}><path d="M86 51q9 1 14-11" stroke="#163A30" strokeWidth="5" strokeLinecap="round"/><circle cx="101" cy="38" r="5" fill="#F6CF79" stroke="#163A30" strokeWidth="2"/></g>
      <path d="M36 74v6m35-6v6" stroke="#163A30" strokeWidth="5" strokeLinecap="round"/>
    </g>
    <path d="M7 39l3 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1z" fill="#F6CF79"/>
  </svg>;
}

export function RobotWelcome() {
  return <div className={styles.greeting}>
    <Robot />
    <p><strong>Hi, builder!</strong> Pick a mission and see what you can make.</p>
  </div>;
}

export function RobotLoading({ student = false }: { student?: boolean }) {
  return <div className={styles.loading} role="status" aria-atomic="true">
    <Robot waiting />
    <p className={styles.label}>{student ? 'Getting your next activity ready…' : 'Getting Ziro ready…'}</p>
    <p className={styles.note}>I wonder what you’ll make today.</p>
  </div>;
}
