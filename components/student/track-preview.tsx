import type { TrackId } from '../../lib/student/paths';

export const trackPreview = {
  explorer: { courseId: 'explorer-intro', promise: 'Spot patterns and play with ideas.', title: 'Can a computer sort fruit?', hook: 'Meet a tool that learns from clues. Start with two make-believe fruits and see how it can get things wrong.' },
  creator: { courseId: 'creator-prompts', promise: 'Turn an idea into something you can share.', title: 'Help AI understand your idea', hook: 'Compare two prompts and see how a goal, an audience and a format can change the result.' },
  innovator: { courseId: 'innovator-python', promise: 'Trace code, test ideas and build a prototype.', title: 'Predict what a tiny program will do', hook: 'Start with a variable and a decision. Trace the steps before you run the code.' },
} as const;

export function TrackArt({ track }: { track: TrackId }) {
  return <svg className="zs-track-art" viewBox="0 0 200 132" fill="none" aria-hidden="true" focusable="false">
    {track === 'explorer' ? <>
      <ellipse cx="102" cy="113" rx="66" ry="10" fill="#bcdccc"/>
      <path d="M27 46l7-11 7 11-7 11zM161 31l6-10 6 10-6 10z" fill="#e8b86d"/>
      <path d="M100 46V29M55 74H44M156 74h-11" stroke="#214b3c" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="100" cy="24" r="6" fill="#e8b86d" stroke="#214b3c" strokeWidth="3"/>
      <rect x="52" y="47" width="96" height="64" rx="22" fill="#f6fff9" stroke="#214b3c" strokeWidth="4"/>
      <rect x="66" y="59" width="68" height="38" rx="12" fill="#214b3c"/>
      <path d="M79 77q5-8 10 0M110 77q5-8 10 0M94 86q6 6 12 0" stroke="#f7d48b" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="174" cy="86" r="4" fill="#428870"/>
    </> : track === 'creator' ? <>
      <ellipse cx="104" cy="112" rx="68" ry="9" fill="#e6ca90"/>
      <rect x="48" y="33" width="90" height="75" rx="12" fill="#fff9e7" stroke="#5b4024" strokeWidth="4"/>
      <path d="M60 49h65M60 61h42" stroke="#ac6e37" strokeWidth="4" strokeLinecap="round"/>
      <path d="M63 92l18-19 11 10 10-10 22 19z" fill="#477f69"/>
      <path d="M126 77l34-48 13 9-34 48-17 10z" fill="#e8b86d" stroke="#5b4024" strokeWidth="4" strokeLinejoin="round"/>
      <path d="M27 34l5-9 5 9-5 9zM163 77l6-11 6 11-6 11z" fill="#ad693f"/>
    </> : <>
      <ellipse cx="103" cy="114" rx="71" ry="9" fill="#bfcce5"/>
      <rect x="37" y="29" width="127" height="77" rx="12" fill="#243944" stroke="#1a2c36" strokeWidth="4"/>
      <path d="M37 47h127" stroke="#8399ac" strokeWidth="2"/>
      <circle cx="51" cy="38" r="3" fill="#e8b86d"/><circle cx="62" cy="38" r="3" fill="#aadac1"/><circle cx="73" cy="38" r="3" fill="#a9bedf"/>
      <path d="M77 62l-13 12 13 12m46-24 13 12-13 12m-15-25-14 27" stroke="#e5f6eb" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M177 55l5-9 5 9-5 9zM19 80l5-9 5 9-5 9z" fill="#a27840"/>
    </>}
  </svg>;
}
