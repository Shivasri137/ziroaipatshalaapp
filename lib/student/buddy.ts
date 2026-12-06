export const topics=[
{id:'patterns',track:'explorer',courseId:'explorer-intro',title:'AI patterns',explain:'AI can learn clues from examples, like shapes of imaginary fruits. It can still make mistakes.',hint:'Think about which shape clues help you sort two fruits.',example:'A round fruit and a curved fruit can be sorted by shape.'},
{id:'prompts',track:'creator',courseId:'creator-prompts',title:'Prompt design',explain:'A useful prompt describes a goal, audience and output format. Check the response for accuracy.',hint:'Try adding an audience and a format to your instruction.',example:'Write a five-sentence fictional robot story for beginners.'},
{id:'conditionals',track:'innovator',courseId:'innovator-python',title:'Python conditionals',explain:'A conditional selects a branch based on whether an expression is true. Python uses indentation to group statements.',hint:'Trace the variable value before evaluating the condition.',example:'If score is 3, the expression score >= 3 is true.'}
] as const;
export const actions=['explain','hint','example'] as const;
export function buddyReply(input:unknown){
 if(!input||typeof input!=='object'||Array.isArray(input))return null;
 const x=input as Record<string,unknown>;
 if(Object.keys(x).length!==2||!Object.prototype.hasOwnProperty.call(x,'topic')||!Object.prototype.hasOwnProperty.call(x,'action'))return null;
 const topic=topics.find(t=>t.id===x.topic);
 const action=actions.find(a=>a===x.action);
 if(!topic||!action)return null;
 return {text:topic[action],mode:'curated' as const,topic:topic.id};
}
export function liveBuddyAvailability(){return {enabled:false as const,reason:'Live AI requires approved consent, authorization, moderation and distributed usage limits.'};}
