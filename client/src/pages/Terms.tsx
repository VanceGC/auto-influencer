import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Terms of Service</h1>
        <p className="text-slate-600 mb-8">Last Updated: December 2024</p>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-slate-700">
              By accessing or using Auto Influencer ("the Service"), you agree to be bound by these
              Terms of Service. If you do not agree to these terms, please do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
            <p className="text-slate-700 mb-4">
              Auto Influencer provides AI-powered social media automation tools, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>AI image and video generation</li>
              <li>AI-powered caption writing</li>
              <li>Social media post scheduling</li>
              <li>Multi-platform content management</li>
              <li>Content template library</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Account Registration</h2>
            <p className="text-slate-700 mb-4">
              To use the Service, you must:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Be at least 18 years of age</li>
              <li>Provide accurate and complete registration information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized access</li>
              <li>Accept responsibility for all activities under your account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Subscription and Payment</h2>
            <p className="text-slate-700 mb-4">
              The Service is offered on a subscription basis with the following terms:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>14-day free trial available for new users</li>
              <li>Subscriptions automatically renew unless cancelled</li>
              <li>Payments are processed through Stripe</li>
              <li>Refunds are provided at our discretion</li>
              <li>We reserve the right to change pricing with 30 days notice</li>
              <li>Usage limits apply based on your subscription tier</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Acceptable Use</h2>
            <p className="text-slate-700 mb-4">You agree NOT to:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Generate or post illegal, harmful, or offensive content</li>
              <li>Violate any social media platform's terms of service</li>
              <li>Impersonate others or misrepresent your identity</li>
              <li>Spam, harass, or engage in abusive behavior</li>
              <li>Attempt to circumvent usage limits or security measures</li>
              <li>Reverse engineer or copy our technology</li>
              <li>Use the Service for any unlawful purpose</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Content Ownership and License</h2>
            <p className="text-slate-700 mb-4">
              You retain ownership of content you create using the Service. However, you grant us a
              limited license to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Store and process your content to provide the Service</li>
              <li>Use AI models to generate content based on your prompts</li>
              <li>Post content to your connected social media accounts as directed</li>
            </ul>
            <p className="text-slate-700 mt-4">
              AI-generated content is provided "as-is" and you are responsible for reviewing and
              approving all content before posting.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Third-Party Services</h2>
            <p className="text-slate-700">
              The Service integrates with third-party platforms (Instagram, Facebook, Twitter, TikTok,
              YouTube). You must comply with their respective terms of service. We are not responsible
              for changes to third-party APIs or services that may affect functionality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Intellectual Property</h2>
            <p className="text-slate-700">
              The Service, including its software, design, and branding, is owned by Vance Global
              Consulting LLC and protected by intellectual property laws. You may not copy, modify,
              or distribute our technology without permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Disclaimers and Limitations</h2>
            <p className="text-slate-700 mb-4">
              THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT GUARANTEE:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Uninterrupted or error-free operation</li>
              <li>Accuracy or quality of AI-generated content</li>
              <li>Specific results or social media growth</li>
              <li>Compatibility with all devices or platforms</li>
            </ul>
            <p className="text-slate-700 mt-4">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE ARE NOT LIABLE FOR ANY INDIRECT, INCIDENTAL,
              OR CONSEQUENTIAL DAMAGES ARISING FROM YOUR USE OF THE SERVICE.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Indemnification</h2>
            <p className="text-slate-700">
              You agree to indemnify and hold harmless Vance Global Consulting LLC from any claims,
              damages, or expenses arising from your use of the Service or violation of these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Termination</h2>
            <p className="text-slate-700 mb-4">
              We may suspend or terminate your account if you:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Violate these Terms of Service</li>
              <li>Fail to pay subscription fees</li>
              <li>Engage in fraudulent or abusive behavior</li>
            </ul>
            <p className="text-slate-700 mt-4">
              You may cancel your subscription at any time through your account settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">12. Changes to Terms</h2>
            <p className="text-slate-700">
              We reserve the right to modify these terms at any time. Continued use of the Service
              after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">13. Governing Law</h2>
            <p className="text-slate-700">
              These terms are governed by the laws of the State of Arizona, United States. Any disputes
              shall be resolved in the courts of Maricopa County, Arizona.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">14. Contact Information</h2>
            <p className="text-slate-700 mb-4">
              For questions about these Terms of Service, please contact:
            </p>
            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="font-semibold">Vance Global Consulting LLC</p>
              <p>9015 W Union Hills Dr</p>
              <p>Ste 107 PMB 148</p>
              <p>Peoria, AZ 85382</p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

