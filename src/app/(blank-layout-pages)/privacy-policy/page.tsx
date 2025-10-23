import Head from 'next/head';

const PrivacyPolicy = () => {
  return (
    <div>
      <Head>
        <title>Privacy Policy | AI Core CRM</title>
        <meta name="description" content="Privacy Policy for AI Core CRM" />
      </Head>
      <div className="bg-gray-50 min-h-screen py-10 px-6">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Privacy Policy</h1>
          <p className="text-gray-600 mb-4">
            The purpose of this Privacy Policy (“the Policy”) is to provide adequate safeguards for the processing of
            Personal Data by AI Core CRM (“us” or “we”) in accordance with applicable data protection laws, including
            the General Data Protection Regulation (GDPR). This policy explains how we use and protect the personal
            data you provide when using our website or services.
          </p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">Who We Are</h2>
          <p className="text-gray-600">
            AI Core CRM is a leading provider of CRM solutions. Our registered address is:
          </p>
          <p className="text-gray-600 font-medium">
            91 Waterloo Road, London, SE1 8RT, United Kingdom.
          </p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">What We Collect</h2>
          <ul className="list-disc pl-5 text-gray-600 space-y-2">
            <li>Personal information such as name, company, and contact details (email, phone number).</li>
            <li>Browser type, IP address, and activity logs from using our website.</li>
            <li>Information provided through forms, subscriptions, or feedback.</li>
            <li>Data collected via cookies and similar technologies.</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">How We Use Your Information</h2>
          <ul className="list-disc pl-5 text-gray-600 space-y-2">
            <li>To provide and improve our services.</li>
            <li>To communicate updates and support information.</li>
            <li>For marketing purposes, with your consent.</li>
            <li>To comply with legal obligations and protect against fraud.</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">Cookies</h2>
          <p className="text-gray-600">
            Cookies are small files stored on your device to enhance user experience. We use cookies to analyze traffic,
            improve our website, and remember your preferences. You can manage or disable cookies in your browser
            settings, but this may affect your experience on our website.
          </p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">Security</h2>
          <p className="text-gray-600">
            We are committed to ensuring the security of your personal data. Our measures include encryption,
            firewalls, and secure data storage. However, no method of transmission over the Internet or electronic
            storage is completely secure, and we cannot guarantee absolute security.
          </p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">Your Rights</h2>
          <ul className="list-disc pl-5 text-gray-600 space-y-2">
            <li>Access, update, or delete your personal data.</li>
            <li>Withdraw consent for data processing at any time.</li>
            <li>File a complaint with a data protection authority if your rights are violated.</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">Links to Other Websites</h2>
          <p className="text-gray-600">
            Our website may contain links to third-party websites. We are not responsible for the privacy practices of
            those sites. Please review their privacy policies before providing any data.
          </p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">Updates to This Policy</h2>
          <p className="text-gray-600">
            We reserve the right to update this Privacy Policy. Any changes will be posted on this page with an updated
            date. Please check back periodically for updates.
          </p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">Contact Us</h2>
          <p className="text-gray-600">
            If you have questions about this Privacy Policy or wish to exercise your rights, please contact us at{' '}
            <a href="mailto:support@aicorecrm.com" className="text-blue-600 underline">
              support@aicorecrm.com
            </a>
            .
          </p>
          <footer className="mt-10 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} AI Core CRM. All rights reserved.
          </footer>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
