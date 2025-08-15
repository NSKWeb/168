import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Multi-Tool Platform',
  description: 'Read our privacy policy to understand how we handle your data.',
};

const PrivacyPolicyPage = () => {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <ul className="list-disc list-inside space-y-2">
          <li>We do not collect personal data.</li>
          <li>Files are processed securely and deleted immediately after use.</li>
          <li>No login required, so no accounts or passwords are stored.</li>
          <li>We use basic analytics (anonymous) to improve the service.</li>
          <li>Compliant with GDPR and other privacy laws.</li>
        </ul>
      </div>
    );
  };

  export default PrivacyPolicyPage;
