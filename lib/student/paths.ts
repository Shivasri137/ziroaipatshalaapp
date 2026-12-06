export type TrackId='explorer'|'creator'|'innovator';
export type Difficulty='beginner'|'intermediate'|'advanced';
export type Unit={id:string;title:string;difficulty:Difficulty;objective:string};
export type Track={id:TrackId;name:string;minAge:number;maxAge:number;description:string;units:readonly Unit[]};
const unit=(id:string,title:string,difficulty:Difficulty,objective:string):Unit=>({id,title,difficulty,objective});
export const tracks:readonly Track[]=[
{id:'explorer',name:'Explorer',minAge:7,maxAge:10,description:'Discover AI through visual activities and stories.',units:[
unit('intro','What is AI?','beginner','Recognize examples of AI and distinguish machines from people.'),
unit('everyday','AI in everyday life','beginner','Identify AI in familiar everyday situations.'),
unit('devices','Smart devices','beginner','Explain how a device responds to simple inputs.'),
unit('recognition','Images and voices','beginner','Explore recognition using non-personal examples.'),
unit('stories','AI storytelling','intermediate','Plan a story using guided creative prompts.'),
unit('responsibility','Responsible AI','beginner','Identify private information and ask a trusted adult for help.')]},
{id:'creator',name:'Creator',minAge:11,maxAge:14,description:'Explore prompts, data and creative AI projects.',units:[
unit('intro','AI foundations','beginner','Describe what AI can and cannot do.'),
unit('genai','Generative AI','beginner','Distinguish generated content from verified facts.'),
unit('prompts','Prompt design','intermediate','Write clear prompts without personal information.'),
unit('images','Image generation','intermediate','Plan safe, original visual concepts.'),
unit('media','Video and presentations','intermediate','Storyboard a responsible multimedia presentation.'),
unit('data','Data and ML basics','intermediate','Explain patterns and training examples.'),
unit('ethics','AI ethics','intermediate','Recognize bias, misinformation and privacy risks.'),
unit('project','Creative AI project','advanced','Combine skills in a guided project.')]},
{id:'innovator',name:'Innovator',minAge:15,maxAge:18,description:'Learn programming, machine learning and AI applications.',units:[
unit('intro','AI fundamentals','beginner','Explain core AI concepts and limitations.'),
unit('python','Python programming','beginner','Write simple programs using variables and control flow.'),
unit('data','Data foundations','intermediate','Clean and explore non-personal datasets.'),
unit('ml','Machine learning','intermediate','Compare supervised and unsupervised approaches.'),
unit('genai','Generative AI','intermediate','Evaluate generated outputs for accuracy.'),
unit('llms','Large language models','intermediate','Explain tokens, context and hallucinations.'),
unit('apis','API integration','advanced','Describe secure server-side API use.'),
unit('automation','AI automation','advanced','Design a bounded workflow with human review.'),
unit('apps','AI application development','advanced','Plan a safe AI-powered application.'),
unit('capstone','Capstone project','advanced','Build and evaluate a responsible prototype.')]}
];
export function getTrack(id:string):Track|undefined{return tracks.find(t=>t.id===id);}
export function recommendTrack(age:number):Track|undefined{
 if(!Number.isInteger(age))return undefined;
 return tracks.find(t=>age>=t.minAge&&age<=t.maxAge);
}
export function filterUnits(track:Track,difficulty:Difficulty|'all'):readonly Unit[]{
 return difficulty==='all'?track.units:track.units.filter(u=>u.difficulty===difficulty);
}
