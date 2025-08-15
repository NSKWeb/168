import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Multi-Tool Platform',
  description: 'Get in touch with us for any questions or suggestions.',
};

const ContactPage = () => {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p className="mb-4">Got questions or suggestions? We’d love to hear from you!</p>
        <p className="mb-4">
          Email: <a href="mailto:support@example.com" className="text-blue-500 hover:underline">support@example.com</a>
        </p>
        <p className="mb-4">Response time: Within 24–48 hours</p>
        <form className="space-y-4 max-w-lg">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" id="name" name="name" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" id="email" name="email" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
            <textarea id="message" name="message" rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
          </div>
          <div>
            <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Send Message
            </button>
          </div>
        </form>
      </div>
    );
  };

  export default ContactPage;
