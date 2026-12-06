import {getCourse} from './courses';
export type EnrollmentAvailability={status:'unavailable';message:string}|{status:'not-found';message:string};
// Fail closed until Module 2 provides trusted identity, consent, RLS and an atomic enrollment operation.
export function enrollmentAvailability(courseId:string):EnrollmentAvailability{
 if(!getCourse(courseId))return {status:'not-found',message:'Course not found.'};
 return {status:'unavailable',message:'Enrollment will open after secure student account integration.'};
}
