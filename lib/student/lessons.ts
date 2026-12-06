import {getCourse,courses} from './courses';
export type Block={kind:'text';text:string}|{kind:'image';src:string;alt:string}|{kind:'video';src:string;captions:string;transcript:string};
export type Lesson={id:string;title:string;blocks:readonly Block[]};
export type Chapter={id:string;title:string;lessons:readonly Lesson[]};
const text=(value:string):Block=>({kind:'text',text:value});
const starter:Record<string,readonly string[]> = {
 'explorer-intro':['AI is a computer tool that can learn patterns from examples. It is not a person and does not have feelings.','Imagine sorting pictures of apples and bananas. A computer can learn clues such as shape and color. It can still make mistakes.','Draw two imaginary fruits and explain how you would sort them. Never share your name, address or photos with an unfamiliar AI tool.'],
 'creator-prompts':['A prompt is an instruction or question given to an AI system. Clear goals and context help it produce more useful answers.','Compare “write a story” with “write a five-sentence adventure about a fictional robot for a school audience.” The second prompt gives a goal, format and audience.','Write a prompt for a fictional poster. Check the output for mistakes and avoid including personal information.'],
 'innovator-python':['Python uses variables to store values and expressions to calculate results. For example, score = 3 assigns the integer 3 to score.','A conditional chooses a branch: if score >= 3, a program can display a success message. Indentation defines the statements inside the branch.','On paper, trace a program that starts with score = 2, adds 1, then checks whether score >= 3. Predict the result before running it in a supervised coding environment.']
};
export function getChapters(courseId:string):readonly Chapter[]{
 const course=getCourse(courseId);const content=starter[courseId];if(!course||!content)return [];
 return [{id:'foundations',title:'Understand the concept',lessons:[{id:'intro',title:'Introduction',blocks:[text(content[0])]},{id:'example',title:'Worked example',blocks:[text(content[1])]}]},{id:'practice',title:'Apply your learning',lessons:[{id:'practice',title:'Guided practice',blocks:[text(content[2]),text('Learning objective: '+course.objective)]}]}];
}
export function getLesson(courseId:string,lessonId:string){
 const chapters=getChapters(courseId);const lessons=chapters.flatMap(c=>c.lessons);const index=lessons.findIndex(l=>l.id===lessonId);
 if(index<0)return undefined;
 return {lesson:lessons[index],previous:lessons[index-1],next:lessons[index+1],position:index+1,total:lessons.length,chapters};
}
export function lessonParams(){return courses.flatMap(c=>getChapters(c.id).flatMap(ch=>ch.lessons.map(l=>({courseId:c.id,lessonId:l.id}))));}
