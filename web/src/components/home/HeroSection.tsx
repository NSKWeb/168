import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="text-center py-20 bg-gray-100">
      <h1 className="text-5xl font-bold mb-4">168 Free Online Tools – Fast, Unlimited, No Sign-Up</h1>
      <p className="text-xl mb-8 text-gray-600">Convert, Edit, Compress, and Enhance files instantly – all in one place.</p>
      <div className="space-x-4">
        <Link href="#tools" className="bg-blue-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-600">
          Browse Tools
        </Link>
        <Link href="#tools" className="bg-gray-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800">
          Start Now
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
