import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Multi-Tool Platform',
  description: 'Learn about the mission behind our free online tools platform.',
};

const AboutPage = () => {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="text-lg">
          We built this platform with one mission: to make everyday digital tasks easy, fast, and free. Whether you need to convert a PDF, upscale an image, remove a background, or transcribe audio – we’ve got you covered. No sign-ups, no limits, no waiting. Just pure productivity, accessible anywhere in the world.
        </p>
      </div>
    );
  };

  export default AboutPage;
