export type CertificateRequirements={courseId:string;curriculumApproved:boolean;lessonIds:readonly string[];quizId:string;quizTotal:number};
export type CertificateEvidence={enrolled:boolean;completedLessonIds:readonly string[];quizId:string;quizScore:number};
 // Evidence must come from an authorized server repository, never from a client.
export function certificateEligibility(r:CertificateRequirements,e:CertificateEvidence){
 const reasons:string[]=[];
 if(!r.curriculumApproved||!r.lessonIds.length)reasons.push('Approved complete curriculum required');
 if(!e.enrolled)reasons.push('Verified enrollment required');
 if(!r.lessonIds.every(id=>e.completedLessonIds.includes(id)))reasons.push('Complete all required lessons');
 if(!r.quizId||e.quizId!==r.quizId||!Number.isSafeInteger(r.quizTotal)||r.quizTotal<=0||!Number.isSafeInteger(e.quizScore)||e.quizScore<0||e.quizScore>r.quizTotal||e.quizScore/r.quizTotal<0.7)reasons.push('Pass the required assessment');
 return {eligible:reasons.length===0,reasons};
}
export function issuanceAvailability(){return {enabled:false as const,reason:'Official issuance requires authenticated verified records and an approved curriculum.'};}
export function isVerificationId(id:unknown):id is string{return typeof id==='string'&&/^ZIRO-[0-9a-f]{32}$/.test(id);}
