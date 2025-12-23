import React from 'react';
import SEO from './SEO';

const TermsView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-in fade-in duration-500">
      <SEO 
        title="Terms of Service" 
        description="Terms of Service for BSB50820. Rules and regulations regarding your enrolment and use of our services."
      />
      
      <div className="prose prose-slate max-w-none">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Terms of Service for BSB50820</h1>
        <p className="font-bold text-gray-500 mb-8">Last Updated: October 26, 2023</p>

        <p className="mb-6">
          Welcome to BSB50820 (referred to as "we," "us," or "our"). These Terms of Service ("Terms") constitute a legally binding agreement between you ("Student," "you," or "your") and BSB50820 regarding your enrolment in and participation in our vocational education and training courses, and your use of our website, learning management system (LMS), and related services.
        </p>
        <p className="mb-6">
          By enrolling in a course, accessing our services, or using our website, you agree to be bound by these Terms. If you do not agree with any part of these Terms, you must not enrol in our courses or use our services.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">1. Definitions</h2>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Provider:</strong> BSB50820, the Registered Training Organisation (RTO) delivering vocational education and training.</li>
          <li><strong>Student:</strong> An individual enrolled in a course offered by the Provider.</li>
          <li><strong>Course/Program:</strong> Any vocational education and training program, unit of competency, or qualification offered by the Provider, including the BSB50820 Diploma of Project Management.</li>
          <li><strong>Services:</strong> All educational services, support services, materials, facilities, website access, and LMS access provided by the Provider.</li>
          <li><strong>Website:</strong> The official website of BSB50820 at [Insert Website URL].</li>
          <li><strong>LMS:</strong> Learning Management System, the online platform used for course delivery, resources, and assessments.</li>
          <li><strong>USI:</strong> Unique Student Identifier.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">2. Eligibility and Enrolment</h2>
        <p className="mb-4">
          <strong>2.1. Eligibility:</strong> To enrol in a course, you must meet the specific entry requirements for that course, including age, language, literacy, and numeracy requirements, and any prerequisite qualifications or experience. You must also hold a valid USI.
        </p>
        <p className="mb-4">
          <strong>2.2. Application:</strong> All applications for enrolment must be submitted using our designated application process and forms, providing accurate and complete information.
        </p>
        <p className="mb-4">
          <strong>2.3. Acceptance:</strong> Your enrolment is confirmed only upon our written acceptance, completion of all enrolment documentation, and payment of any initial fees or establishment of a valid payment plan. We reserve the right to refuse enrolment at our sole discretion.
        </p>
        <p className="mb-6">
          <strong>2.4. Unique Student Identifier (USI):</strong> It is a mandatory requirement for all students undertaking nationally recognised training to have a USI. We will assist you in obtaining or verifying your USI if needed, but ultimately, it is your responsibility to have one.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">3. Course Fees and Payments</h2>
        <p className="mb-4">
          <strong>3.1. Fees:</strong> Course fees are published in our course information and enrolment forms. Fees are subject to change, but changes will not apply retrospectively to students already enrolled for the current study period.
        </p>
        <p className="mb-4">
          <strong>3.2. Payment Schedule:</strong> You agree to pay all fees by the due dates specified in your Letter of Offer, Payment Plan Agreement, or Invoice.
        </p>
        <p className="mb-4">
          <strong>3.3. Payment Methods:</strong> We accept payment via [list accepted payment methods, e.g., credit card, bank transfer, VET Student Loan].
        </p>
        <p className="mb-4">
          <strong>3.4. Refund Policy:</strong> Our Refund Policy is available separately on our website and forms part of these Terms. You acknowledge that you have read and understood this policy. Refunds will be processed in accordance with our Refund Policy and Australian Consumer Law.
        </p>
        <p className="mb-6">
          <strong>3.5. Default in Payment:</strong> Failure to make payments by the due date may result in suspension from your course, withholding of results, certificates, or statements of attainment, and may incur late payment fees or debt recovery actions.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4. Course Delivery and Student Responsibilities</h2>
        <p className="mb-4">
          <strong>4.1. Course Materials:</strong> We will provide access to course materials necessary for your studies. These materials are for your personal use during the course only and are subject to intellectual property rights (see Section 8).
        </p>
        <p className="mb-4">
          <strong>4.2. Delivery Method:</strong> Courses may be delivered via various methods, including face-to-face, online (via LMS), blended learning, or workplace-based training. Specific delivery details are outlined in the course information.
        </p>
        <p className="mb-2"><strong>4.3. Student Conduct:</strong> You agree to:</p>
        <ul className="list-disc pl-6 space-y-1 mb-4">
          <li>Treat all staff, fellow students, and industry partners with respect.</li>
          <li>Comply with all Provider policies and procedures, including those relating to student behaviour, academic integrity, anti-discrimination, harassment, and Work Health and Safety (WHS).</li>
          <li>Act professionally and ethically at all times, especially during practical placements.</li>
          <li>Not engage in any form of academic misconduct, including plagiarism, cheating, or collusion.</li>
          <li>Adhere to our IT Acceptable Use Policy when using our systems and equipment.</li>
        </ul>
        <p className="mb-4">
          <strong>4.4. Attendance/Engagement:</strong> You are responsible for maintaining satisfactory attendance or engagement levels as specified for your course. Failure to do so may impact your progression or completion.
        </p>
        <p className="mb-4">
          <strong>4.5. Assessments:</strong> You must complete all assessments according to the guidelines and deadlines provided. You are responsible for demonstrating competency as required by the Training Package.
        </p>
        <p className="mb-6">
          <strong>4.6. Technology Requirements:</strong> For online or blended courses, you are responsible for having access to the necessary technology (e.g., computer, internet access, specific software) as outlined in the course requirements.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">5. Provider Responsibilities</h2>
        <p className="mb-4">
          <strong>5.1. Quality Training:</strong> We commit to providing quality training and assessment services in compliance with the VET Quality Framework and ASQA Standards for RTOs.
        </p>
        <p className="mb-4">
          <strong>5.2. Qualified Staff:</strong> Our trainers and assessors are appropriately qualified and experienced to deliver the courses.
        </p>
        <p className="mb-4">
          <strong>5.3. Support:</strong> We will provide reasonable academic and administrative support to assist you in your studies.
        </p>
        <p className="mb-6">
          <strong>5.4. Safe Environment:</strong> We will take reasonable steps to provide a safe learning environment in accordance with WHS legislation.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">6. Complaints and Appeals</h2>
        <p className="mb-4">
          <strong>6.1. Policy:</strong> We have a comprehensive Complaints and Appeals Policy available on our website.
        </p>
        <p className="mb-6">
          <strong>6.2. Process:</strong> If you have a complaint or wish to appeal an assessment decision, you must follow the procedures outlined in this policy. We are committed to fair and transparent resolution processes.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">7. Completion and Certification</h2>
        <p className="mb-4">
          <strong>7.1.</strong> Upon successful completion of all course requirements and full payment of all fees, you will be issued with a nationally recognised Qualification or Statement of Attainment.
        </p>
        <p className="mb-6">
          <strong>7.2.</strong> Certificates will not be issued if there are outstanding fees or uncompleted administrative requirements.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">8. Intellectual Property</h2>
        <p className="mb-4">
          <strong>8.1.</strong> All course materials, content, designs, logos, and trademarks provided by BSB50820 are the intellectual property of BSB50820 or its licensors.
        </p>
        <p className="mb-4">
          <strong>8.2.</strong> You are granted a limited, non-exclusive, non-transferable license to use the course materials solely for your personal educational purposes related to the course you are enrolled in.
        </p>
        <p className="mb-4">
          <strong>8.3.</strong> You must not reproduce, distribute, modify, publish, adapt, or exploit any course materials for commercial purposes or any purpose other than your personal study, without our prior written consent.
        </p>
        <p className="mb-6">
          <strong>8.4.</strong> Any intellectual property developed by you during your course (e.g., assessment submissions) remains your property, however, you grant us a non-exclusive, royalty-free license to use such work for assessment, moderation, and quality assurance purposes.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">9. Disclaimer of Warranties</h2>
        <p className="mb-6">
          Our services are provided "as is" and "as available" without any warranties of any kind, either express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that our services will be uninterrupted, error-free, or that defects will be corrected.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">10. Limitation of Liability</h2>
        <p className="mb-4">To the maximum extent permitted by law, BSB50820 and its officers, employees, and agents shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, use, goodwill, or other intangible losses, resulting from:</p>
        <ul className="list-disc pl-6 space-y-1 mb-4">
          <li>Your access to or use of or inability to access or use the services.</li>
          <li>Any conduct or content of any third party on the services.</li>
          <li>Any content obtained from the services.</li>
          <li>Unauthorised access, use, or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence), or any other legal theory, whether or not we have been informed of the possibility of such damage.</li>
        </ul>
        <p className="mb-6">This limitation of liability does not seek to exclude or limit liability for consumer guarantees under the Australian Consumer Law.</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">11. Termination</h2>
        <p className="mb-4">
          <strong>11.1. By Student:</strong> You may withdraw from your course at any time by providing written notice. The terms of our Refund Policy will apply.
        </p>
        <p className="mb-4">
          <strong>11.2. By Provider:</strong> We reserve the right to suspend or terminate your enrolment for reasons including, but not limited to:
        </p>
        <ul className="list-disc pl-6 space-y-1 mb-4">
          <li>Breach of these Terms or any Provider policy (e.g., academic misconduct, serious behavioural issues, non-payment of fees).</li>
          <li>Failure to meet course progression requirements.</li>
          <li>Misrepresentation during the enrolment process.</li>
          <li>Where we determine it is no longer appropriate for you to continue the course.</li>
          <li>Circumstances beyond our control (e.g., unforeseen course cancellation).</li>
        </ul>
        <p className="mb-6">Termination may result in forfeiture of fees paid, in accordance with our Refund Policy.</p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">12. Governing Law</h2>
        <p className="mb-6">
          These Terms shall be governed and construed in accordance with the laws of the State of [Insert State/Territory, e.g., Victoria] and the Commonwealth of Australia, without regard to its conflict of law provisions. You agree to submit to the exclusive jurisdiction of the courts located in [Insert State/Territory, e.g., Victoria] to resolve any legal matter arising from these Terms.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">13. Changes to Terms</h2>
        <p className="mb-6">
          We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion. Your continued enrolment or use of our services after such changes constitutes your acceptance of the new Terms.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">14. Contact Us</h2>
        <p className="mb-4">If you have any questions about these Terms, please contact us:</p>
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <p className="font-bold">Student Services</p>
          <p>BSB50820</p>
          <p>[Insert Physical Address of RTO]</p>
          <p>[Insert Email Address]</p>
          <p>[Insert Phone Number]</p>
        </div>
      </div>
    </div>
  );
};

export default TermsView;