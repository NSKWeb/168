import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Multi-Tool Platform',
  description: 'Read our terms of service before using our platform.',
};

const TermsOfServicePage = () => {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
        <ul className="list-disc list-inside space-y-2">
          <li>The service is provided “as is” without warranty.</li>
          <li>Users may not use the platform for illegal purposes.</li>
          <li>We are not responsible for any loss of data or misuse of results.</li>
          <li>Files must not contain harmful, illegal, or copyrighted content without rights.</li>
          <li>Continued use of the site means you agree to these terms.</li>
        </ul>
      </div>
    );
  };

  export default TermsOfServicePage;
