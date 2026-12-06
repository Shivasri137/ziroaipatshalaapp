export type Question={id:string;kind:'mcq'|'true_false';prompt:string;options:readonly {id:string;label:string}[]};
export type Quiz={id:string;courseId:string;title:string;questions:readonly Question[]};
export type QuizResult={score:number;total:number;items:{id:string;correct:boolean;explanation:string}[]};
