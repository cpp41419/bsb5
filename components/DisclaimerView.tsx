import React from 'react';
import SEO from './SEO';

const DisclaimerView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-in fade-in duration-500">
      <SEO 
        title="Disclaimer" 
        description="Disclaimer for BSB50820. Educational purposes, no guarantees, and limitations of liability."
      />
      
      <div className="prose prose-slate max-w-none">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Disclaimer for BSB50820</h1>
        <p className="font-bold text-gray-500 mb-8">Last Updated: October 26, 2023</p>

        <p className="mb-6">
          The information provided by BSB50820 on its website, in course materials, and through its general communications is for general educational and informational purposes only. While we endeavour to keep the information up-to-date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website, course content, or the information, products, services, or related graphics contained on the website or in materials for any purpose. Any reliance you place on such information is therefore strictly at your own risk.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">1. General Information & Educational Purpose</h2>
        <p className="mb-6">
          All content provided by BSB50820, including course descriptions, outlines, and general advice, is intended solely for educational purposes related to vocational education and training. It is not intended to be a substitute for professional advice relevant to your specific circumstances (e.g., legal, financial, or specific industry operational advice). You should not act or refrain from acting on the basis of any content included without seeking appropriate professional advice on your particular facts and circumstances.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">2. Accuracy of Information & Course Details</h2>
        <p className="mb-6">
          While we strive to ensure that all information provided is accurate and current, course content, units of competency, delivery methods, fees, and schedules are subject to change without notice. We recommend verifying any critical information directly with our admissions or student services team. We reserve the right to modify, suspend, or discontinue any aspect of our courses or services at any time.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">3. No Guarantee of Outcomes</h2>
        <p className="mb-6">
          BSB50820 provides quality vocational education and training designed to equip students with relevant skills and knowledge. However, we do not guarantee specific employment outcomes, job placement, salary levels, or business success as a result of completing our courses. Individual results will vary based on effort, prior experience, market conditions, and other factors beyond our control.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4. External Links Disclaimer</h2>
        <p className="mb-6">
          Our website and course materials may contain links to external websites that are not provided or maintained by or in any way affiliated with BSB50820. Please note that BSB50820 does not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them. We have no control over the nature, content, and availability of those sites.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">5. Limitation of Liability</h2>
        <p className="mb-6">
          To the maximum extent permitted by law, BSB50820, its officers, employees, and agents will not be liable for any loss or damage whatsoever, including without limitation, indirect or consequential loss or damage, or any loss or damage arising from loss of data or profits arising out of, or in connection with, the use of this website, our services, or reliance on any information provided by us. This includes liability for any direct, indirect, special, punitive, incidental, exemplary, or consequential damages (including loss of profits, data, revenue, business, or anticipated savings) whatsoever.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">6. Viruses and Security</h2>
        <p className="mb-6">
          While we take reasonable measures to protect our website and systems, we cannot guarantee that our website will be free from viruses, errors, or other harmful components. You are responsible for implementing sufficient procedures and checkpoints to satisfy your particular requirements for anti-virus protection and accuracy of data input and output, and for maintaining a means external to our site for the reconstruction of any lost data.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">7. Governing Law</h2>
        <p className="mb-6">
          This disclaimer shall be governed by and construed in accordance with the laws of the State of [Insert State/Territory, e.g., Victoria] and the Commonwealth of Australia.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">8. Changes to This Disclaimer</h2>
        <p className="mb-6">
          We may update this Disclaimer from time to time. The "Last Updated" date at the top of this policy will indicate when it was last revised. We encourage you to review this Disclaimer periodically.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">9. Contact Us</h2>
        <p className="mb-4">If you have any questions about this Disclaimer, please contact us:</p>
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

export default DisclaimerView;