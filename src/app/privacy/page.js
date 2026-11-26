'use client';

import Header from '../components/header/header';
import Footer from '../components/footer/footer';

const CONTACT_EMAIL = 'pnani18dec@gmail.com';

function EmailLink() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="text-teal-700 underline hover:text-teal-900"
    >
      {CONTACT_EMAIL}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Header />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <article className="max-w-4xl mx-auto bg-white sm:border sm:border-gray-200 sm:rounded-xl sm:shadow-sm p-4 sm:p-10 leading-relaxed space-y-5">
          <h1 className="text-3xl font-bold text-[#004225] border-b border-gray-200 pb-4">
            Privacy Policy
          </h1>

          <p>
            This privacy policy applies to the ScienceVault app for mobile
            devices, together with any related services operated by Penumala Nani
            (collectively, the &quot;Application&quot;). Penumala Nani is hereby
            referred to as the &quot;Service Provider&quot;.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">
              Information Collection and Use
            </h2>
            <p>
              The Application does <strong>not</strong> collect, store,
              transmit, or process any personal information, device information,
              or usage data when you download or use it. Specifically, the
              Application does not collect:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Personally identifiable information (such as your name, email
                address, phone number, or account credentials)
              </li>
              <li>Your device&apos;s Internet Protocol (IP) address</li>
              <li>
                Pages or screens visited, date and time of visits, or time spent
                within the Application
              </li>
              <li>
                Mobile operating system, device identifiers, or location data
              </li>
            </ul>
            <p>
              The Service Provider does not require you to register or provide
              any personal information to use the Application. Any data or
              preferences used by the Application remain strictly on your device
              and are never sent to the Service Provider or any external servers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">
              Cookies and Tracking Technologies
            </h2>
            <p>
              The Application does <strong>not</strong> use cookies, third-party
              analytics SDKs, tracking pixels, advertising identifiers, or any
              similar tracking technologies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">
              Third-Party Access and Data Sharing
            </h2>
            <p>
              Because the Application does not collect any personal, device, or
              usage data, no information (including aggregated or anonymized data)
              is transmitted to external services, shared with third parties,
              sold, or transferred internationally.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">
              Data Retention Policy
            </h2>
            <p>
              The Service Provider does not collect or retain any user data,
              automatically collected data, or usage logs on external servers.
              If you voluntarily contact the Service Provider by email (for
              example, for support), your email address and message are used
              solely to respond to your inquiry and can be deleted upon request.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">
              Your Rights and Opt-Out Rights
            </h2>
            <p>
              Because the Application does not collect any personal or usage
              data, no personal data is held by the Service Provider through the
              Application, and there is no data collection to opt out of. You
              may stop using the Application at any time by uninstalling it
              using the standard uninstall process on your mobile device.
            </p>
            <p>
              If you have contacted the Service Provider directly via email and
              wish to request access to, correction of, or deletion of that
              correspondence (including under applicable laws such as GDPR or
              CCPA/CPRA), please contact <EmailLink />.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">Children</h2>
            <p>
              The Application does not knowingly collect any personally
              identifiable information or usage data from anyone, including
              children under 3 years of age (or such higher age as required by
              applicable law). If you are a parent or legal guardian and believe
              that your child has sent personal information directly to the
              Service Provider (such as via email), please contact <EmailLink />{' '}
              so that the Service Provider can promptly delete it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">Security</h2>
            <p>
              Because the Application does not collect, process, or transmit
              personal information to external servers, your information remains
              on your device. For any direct support correspondence sent via
              email, the Service Provider takes reasonable precautions to
              safeguard its confidentiality.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">Changes</h2>
            <p>
              The Service Provider may update this Privacy Policy from time to
              time. Any updates will be posted on this page with an effective
              date. You are advised to review this Privacy Policy periodically
              for any changes.
            </p>
            <p className="font-medium text-gray-900">
              This privacy policy is effective as of 2026-11-22
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">
              Your Consent
            </h2>
            <p>
              By using the Application, you acknowledge the terms of this
              Privacy Policy. Because the Application does not collect personal
              or tracking data, no tracking consent is required.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#004225] pt-2">
              Contact Us
            </h2>
            <p>
              If you have any questions regarding privacy while using the
              Application, or have questions about these practices, please
              contact the Service Provider via email at <EmailLink />.
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
