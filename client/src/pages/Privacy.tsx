import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-slate-600 mb-8">Last Updated: December 2024</p>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
            <p className="text-slate-700 mb-4">
              We collect information you provide directly to us when you create an account, use our services,
              or communicate with us. This includes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Account information (name, email address, password)</li>
              <li>Social media account credentials (via OAuth)</li>
              <li>Content you create or upload (images, videos, captions)</li>
              <li>Payment information (processed securely through Stripe)</li>
              <li>Usage data and analytics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
            <p className="text-slate-700 mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Provide, maintain, and improve our services</li>
              <li>Generate AI-powered content based on your prompts</li>
              <li>Schedule and post content to your connected social media accounts</li>
              <li>Process payments and manage subscriptions</li>
              <li>Send you service-related communications</li>
              <li>Analyze usage patterns to improve our platform</li>
              <li>Detect and prevent fraud or abuse</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Information Sharing</h2>
            <p className="text-slate-700 mb-4">
              We do not sell your personal information. We may share your information with:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Service providers who assist in operating our platform (AI services, payment processors)</li>
              <li>Social media platforms where you've authorized us to post content</li>
              <li>Law enforcement when required by law or to protect our rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
            <p className="text-slate-700">
              We implement industry-standard security measures to protect your information, including
              encryption, secure authentication, and regular security audits. However, no method of
              transmission over the internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Your Rights</h2>
            <p className="text-slate-700 mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Access and download your personal data</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your account and data</li>
              <li>Opt out of marketing communications</li>
              <li>Withdraw consent for data processing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Cookies and Tracking</h2>
            <p className="text-slate-700">
              We use cookies and similar technologies to maintain your session, remember your preferences,
              and analyze usage patterns. You can control cookies through your browser settings. See our
              Cookie Policy for more details.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Data Retention</h2>
            <p className="text-slate-700">
              We retain your information for as long as your account is active or as needed to provide
              services. After account deletion, we may retain certain information for legal compliance
              and fraud prevention purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. International Data Transfers</h2>
            <p className="text-slate-700">
              Your information may be transferred to and processed in countries other than your country
              of residence. We ensure appropriate safeguards are in place for such transfers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Children's Privacy</h2>
            <p className="text-slate-700">
              Our services are not intended for users under 18 years of age. We do not knowingly collect
              information from children under 18.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Changes to This Policy</h2>
            <p className="text-slate-700">
              We may update this Privacy Policy from time to time. We will notify you of significant
              changes by email or through our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact Us</h2>
            <p className="text-slate-700 mb-4">
              If you have questions about this Privacy Policy or wish to exercise your rights, please
              contact us at:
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

