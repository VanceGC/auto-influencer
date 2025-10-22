import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Cookies() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Cookie Policy</h1>
        <p className="text-slate-600 mb-8">Last Updated: December 2024</p>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. What Are Cookies</h2>
            <p className="text-slate-700">
              Cookies are small text files stored on your device when you visit our website. They help
              us provide a better user experience by remembering your preferences and analyzing how you
              use our Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Types of Cookies We Use</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Essential Cookies</h3>
                <p className="text-slate-700">
                  These cookies are necessary for the Service to function properly. They enable core
                  features like authentication, security, and session management.
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-700">
                  <li><strong>Session Cookie:</strong> Maintains your login state</li>
                  <li><strong>Security Tokens:</strong> Protects against CSRF attacks</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Functional Cookies</h3>
                <p className="text-slate-700">
                  These cookies remember your preferences and choices to provide a personalized experience.
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-700">
                  <li><strong>Theme Preference:</strong> Remembers your dark/light mode choice</li>
                  <li><strong>Language Settings:</strong> Stores your preferred language</li>
                  <li><strong>Sidebar Width:</strong> Remembers your dashboard layout preferences</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Analytics Cookies</h3>
                <p className="text-slate-700">
                  These cookies help us understand how visitors use our Service so we can improve it.
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-700">
                  <li><strong>Usage Analytics:</strong> Tracks page views and feature usage</li>
                  <li><strong>Performance Monitoring:</strong> Identifies technical issues</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Third-Party Cookies</h3>
                <p className="text-slate-700">
                  We use third-party services that may set their own cookies:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-700">
                  <li><strong>Stripe:</strong> Payment processing and fraud prevention</li>
                  <li><strong>OAuth Providers:</strong> Social media authentication</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. How We Use Cookies</h2>
            <p className="text-slate-700 mb-4">We use cookies to:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Keep you signed in to your account</li>
              <li>Remember your preferences and settings</li>
              <li>Analyze usage patterns and improve our Service</li>
              <li>Detect and prevent fraud or security issues</li>
              <li>Provide personalized content and recommendations</li>
              <li>Measure the effectiveness of our marketing campaigns</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Cookie Duration</h2>
            <div className="space-y-3 text-slate-700">
              <p>
                <strong>Session Cookies:</strong> Deleted when you close your browser
              </p>
              <p>
                <strong>Persistent Cookies:</strong> Remain on your device for a set period (typically
                1 year) or until you delete them
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Managing Cookies</h2>
            <p className="text-slate-700 mb-4">
              You have several options for managing cookies:
            </p>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Browser Settings</h3>
                <p className="text-slate-700">
                  Most browsers allow you to control cookies through their settings. You can:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-700">
                  <li>Block all cookies</li>
                  <li>Accept only first-party cookies</li>
                  <li>Delete cookies after each session</li>
                  <li>Receive notifications when cookies are set</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Browser-Specific Instructions</h3>
                <ul className="list-disc pl-6 space-y-1 text-slate-700">
                  <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies</li>
                  <li><strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
                  <li><strong>Safari:</strong> Preferences → Privacy → Cookies and Website Data</li>
                  <li><strong>Edge:</strong> Settings → Privacy → Cookies and Site Permissions</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
              <p className="text-slate-700">
                <strong>Note:</strong> Blocking essential cookies may prevent you from using certain
                features of the Service, including the ability to sign in.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Do Not Track Signals</h2>
            <p className="text-slate-700">
              Some browsers include a "Do Not Track" (DNT) feature. Currently, there is no industry
              standard for how to respond to DNT signals. We do not currently respond to DNT signals,
              but you can control cookies through your browser settings as described above.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Updates to This Policy</h2>
            <p className="text-slate-700">
              We may update this Cookie Policy from time to time to reflect changes in technology or
              legal requirements. We will notify you of significant changes by posting a notice on our
              website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Your Rights</h2>
            <p className="text-slate-700 mb-4">
              Depending on your location, you may have rights regarding cookies, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>The right to opt out of non-essential cookies</li>
              <li>The right to withdraw consent at any time</li>
              <li>The right to access information about cookies we use</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
            <p className="text-slate-700 mb-4">
              If you have questions about our use of cookies, please contact us at:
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

