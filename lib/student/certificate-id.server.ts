import {randomBytes} from 'node:crypto';
// Reserved for future authorized transactional issuance; enforce a unique database constraint.
export function createVerificationId(){return 'ZIRO-'+randomBytes(16).toString('hex');}
