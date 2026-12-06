import {StudentCard,StudentBadge} from '../../../components/student/ui';
import {issuanceAvailability} from '../../../lib/student/certificates';
import CertificatePreview from '../../../components/student/certificate-preview';
import Link from 'next/link';
import './certificates.css';
export default function Page(){const availability=issuanceAvailability();return <><section className="zs-hero"><StudentBadge>CERTIFICATE PREVIEW</StudentBadge><h1>Certificates and achievements</h1><p>Celebrate verified learning milestones. No official credentials are available in this preview.</p></section><CertificatePreview/><StudentCard><h2>Eligibility requirements</h2><ul><li>Approved complete curriculum</li><li>Verified enrollment</li><li>All required lessons completed</li><li>Required assessment passed at 70% or higher</li></ul><p>{availability.reason}</p><button className="zs-button" disabled>Issue official certificate</button></StudentCard><StudentCard><h2>Achievement gallery</h2><p>First steps · Course explorer · Mission builder · Quiz achiever</p><p>No verified achievements available in this preview.</p><Link href="/student/progress">View progress</Link></StudentCard></>;}
