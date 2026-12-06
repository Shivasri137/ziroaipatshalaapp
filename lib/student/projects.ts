export type ProjectStatus='draft'|'submitted'|'reviewed';
export type ProjectDraft={missionId:string;title:string;description:string;status:'draft'};
export const MAX_FILE_BYTES=5*1024*1024;
const allowed:Record<string,string>={pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',txt:'text/plain'};
export function validateFileMetadata(file:{name:string;size:number;type:string}):string|null{
 const ext=file.name.split('.').pop()?.toLowerCase()??'';
 if(!Object.prototype.hasOwnProperty.call(allowed,ext)||allowed[ext]!==file.type)return 'Choose a PDF, PNG, JPEG or plain text file.';
 if(!Number.isSafeInteger(file.size)||file.size<=0||file.size>MAX_FILE_BYTES)return 'File must be between 1 byte and 5 MB.';
 return null;
}
export function validateDraft(title:string,description:string):string|null{
 if(!title.trim()||title.trim().length>80)return 'Enter a title of 1–80 characters.';
 if(!description.trim()||description.trim().length>1000)return 'Enter a description of 1–1000 characters.';
 return null;
}
export function submissionAvailability(){return {enabled:false as const,message:'Secure submission requires a connected student account and private storage.'};}
