import React from 'react';
import SEO from './SEO';

const PrivacyView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-in fade-in duration-500">
      <SEO 
        title="Privacy Policy" 
        description="Privacy Policy for BSB50820. How we collect, use, and protect your personal information."
      />
      
      <div className="prose prose-slate max-w-none">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Privacy Policy for BSB50820</h1>
        <p className="font-bold text-gray-500 mb-8">Last Updated: October 26, 2023</p>

        <p className="mb-6">
          Welcome to BSB50820 (referred to as "we," "us," or "our"). We are committed to protecting the privacy of our students, prospective students, staff, and website visitors. This Privacy Policy outlines how we collect, use, store, share, and protect your personal information in accordance with the <em>Privacy Act 1988 (Cth)</em> and the Australian Privacy Principles (APPs).
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">1. Introduction</h2>
        <p className="mb-6">
          BSB50820 is a vocational education and training provider. In the course of delivering our services, we may collect and hold personal information. We are dedicated to transparently managing this information and ensuring its security.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">2. What Information We Collect</h2>
        <p className="mb-4">We may collect various types of personal information, including but not limited to:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Identification and Contact Information:</strong> Name, address, email address, phone number, date of birth, gender, nationality, passport or visa details (if applicable), Unique Student Identifier (USI).</li>
          <li><strong>Demographic Information:</strong> Indigenous status, disability status, language spoken at home, country of birth. (Collected for reporting and support purposes, where voluntarily provided).</li>
          <li><strong>Academic and Enrolment Information:</strong> Previous qualifications, academic history, course enrolment details, assessment results, attendance records, course progression, feedback, and complaints.</li>
          <li><strong>Financial Information:</strong> Payment details (e.g., credit card information, bank account details for refunds), billing address, VET Student Loan eligibility information (if applicable).</li>
          <li><strong>Employment Information:</strong> Current or previous employment details, work experience, employer details (for workplace assessments or placements).</li>
          <li><strong>Website Usage Data:</strong> IP address, browser type, operating system, pages visited, time spent on our website or learning management system (LMS), cookies, and other analytics data.</li>
          <li><strong>Health Information:</strong> Relevant health conditions, medical certificates, or accessibility requirements (where necessary for student support, reasonable adjustments, or WHS considerations, with your consent).</li>
          <li><strong>Correspondence:</strong> Records of communications with us, including emails, phone calls, and physical mail.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">3. How We Collect Information</h2>
        <p className="mb-4">We collect personal information in several ways:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Directly from You:</strong> When you inquire about a course, apply for enrolment, complete forms, attend classes, submit assessments, communicate with our staff, or use our online services (e.g., website, LMS).</li>
          <li><strong>From Third Parties:</strong>
            <ul className="list-circle pl-6 mt-2 space-y-1">
              <li><strong>Government Agencies:</strong> Such as the Department of Education, Skills and Employment (DESE), State Training Authorities, the National Centre for Vocational Education Research (NCVER), and the Australian Skills Quality Authority (ASQA) for reporting and verification purposes (e.g., USI verification, VET Student Loan data).</li>
              <li><strong>Previous Education Providers:</strong> With your consent, for verification of prior learning or qualifications.</li>
              <li><strong>Industry Partners/Employers:</strong> For practical placement coordination, workplace assessments, or employment outcomes.</li>
              <li><strong>Publicly Available Sources:</strong> Limited information from public records where relevant and lawful.</li>
              <li><strong>Technology Providers:</strong> Through cookies and analytics tools when you use our website or LMS.</li>
            </ul>
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4. Why We Collect and Use Your Information</h2>
        <p className="mb-4">We collect and use your personal information for the following primary purposes:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Course Enrolment and Delivery:</strong> To process your application, enrol you in courses, deliver training, manage assessments, track academic progress, and issue qualifications.</li>
          <li><strong>Student Support:</strong> To provide academic support, pastoral care, career guidance, and reasonable adjustments for students with specific needs.</li>
          <li><strong>Regulatory Compliance:</strong> To meet our obligations as a Registered Training Organisation (RTO) under the <em>National VET Regulator Act 2011</em>, ASQA Standards, and other relevant state and federal legislation. This includes reporting data to government agencies (e.g., AVETMISS reporting, VET Student Loan data).</li>
          <li><strong>Financial Administration:</strong> To process payments, manage fees, administer refunds, and manage VET Student Loan applications and reporting.</li>
          <li><strong>Communication:</strong> To send you important information about your course, updates, events, and respond to your inquiries.</li>
          <li><strong>Marketing and Promotion:</strong> To inform you about other courses, services, or events that may be of interest to you. You can opt-out of marketing communications at any time.</li>
          <li><strong>Work Health and Safety (WHS):</strong> To ensure a safe learning environment, especially during practical components or placements.</li>
          <li><strong>Internal Operations:</strong> For planning, research, quality assurance, statistical analysis, and improving our courses and services.</li>
          <li><strong>Industry Placements:</strong> To arrange and manage practical placements with industry partners, where applicable to your course.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">5. Disclosure of Your Information</h2>
        <p className="mb-4">We may disclose your personal information to:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Government Bodies:</strong> As required by law, to relevant state and federal government departments and agencies, including ASQA, NCVER, and the Department of Education, Skills and Employment (for VET Student Loans, USI verification, and AVETMISS reporting).</li>
          <li><strong>Third-Party Service Providers:</strong> Such as our Learning Management System (LMS) providers, IT support, payment processors, marketing agencies, and cloud storage providers. These providers are bound by confidentiality agreements and are only authorised to use your information for the specific services they provide to us.</li>
          <li><strong>Industry Partners/Employers:</strong> For the purpose of facilitating practical placements, workplace assessments, or reporting on student progress (with your consent, where required).</li>
          <li><strong>Parents/Guardians:</strong> If you are under 18 years of age, information may be shared with your legal guardian.</li>
          <li><strong>Other Education Providers:</strong> For verification of prior learning or enrolment transfers, with your consent.</li>
          <li><strong>Legal Requirements:</strong> Where required by law, court order, or governmental request.</li>
          <li><strong>Emergency Situations:</strong> To protect the health, safety, or welfare of an individual or the public.</li>
        </ul>
        <p className="mb-6">We will not sell your personal information to third parties for their independent marketing or commercial use.</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">6. Data Quality and Security</h2>
        <p className="mb-4">We take reasonable steps to:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Ensure Accuracy:</strong> Make sure the personal information we collect, use, and disclose is accurate, complete, and up-to-date.</li>
          <li><strong>Protect Data:</strong> Safeguard your personal information from misuse, interference, loss, unauthorised access, modification, or disclosure. This includes implementing physical, technical, and administrative security measures such as secure servers, encryption, access controls, and staff training.</li>
          <li><strong>Destroy/De-identify:</strong> Securely destroy or de-identify personal information when it is no longer needed for any lawful purpose or required to be retained by law.</li>
        </ul>
        <p className="mb-6">While we strive to protect your personal information, we cannot guarantee the absolute security of any information transmitted over the internet.</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">7. Accessing and Correcting Your Information</h2>
        <p className="mb-4">You have the right to:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Access:</strong> Request access to the personal information we hold about you. We will respond to your request within a reasonable timeframe and may charge a reasonable fee for providing access where permitted by law.</li>
          <li><strong>Correct:</strong> Request correction of any inaccurate, incomplete, or outdated personal information we hold about you.</li>
        </ul>
        <p className="mb-6">To make an access or correction request, please contact us using the details below.</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">8. Cookies and Website Analytics</h2>
        <p className="mb-4">Our website may use "cookies" and similar technologies to enhance user experience, analyse website usage, and for marketing purposes. Cookies are small text files placed on your device. You can configure your browser to refuse all cookies or to indicate when a cookie is being sent, but some website features may not function properly without them.</p>
        <p className="mb-6">We may use third-party analytics services (e.g., Google Analytics) to collect and analyse anonymous data about website usage, which helps us improve our website and services.</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">9. Links to Other Websites</h2>
        <p className="mb-6">Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party websites you visit.</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">10. Changes to This Privacy Policy</h2>
        <p className="mb-6">We may update this Privacy Policy from time to time to reflect changes in our practices or legal obligations. The "Last Updated" date at the top of this policy will indicate when it was last revised. We encourage you to review this policy periodically.</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">11. How to Make a Complaint</h2>
        <p className="mb-6">If you believe we have breached the Australian Privacy Principles or mishandled your personal information, you have the right to make a complaint. Please contact us in writing using the details below. We will investigate your complaint and respond within a reasonable timeframe.</p>
        <p className="mb-6">If you are not satisfied with our response, you may lodge a complaint with the Office of the Australian Information Commissioner (OAIC).</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">12. Contact Us</h2>
        <p className="mb-4">If you have any questions about this Privacy Policy or our privacy practices, please contact us:</p>
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <p className="font-bold">Privacy Officer</p>
          <p>BSB50820</p>
          <p>[Insert Physical Address of RTO]</p>
          <p>[Insert Email Address]</p>
          <p>[Insert Phone Number]</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyView;