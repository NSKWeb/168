"use client";

import { useState } from 'react';

const PngToJpgConverter = () => {
  const [file, setFile] = useState<File | null>(null);
  const [convertedFile, setConvertedFile] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile && selectedFile.type === 'image/png') {
      setFile(selectedFile);
      setConvertedFile(null);
      setError(null);
    } else {
      setError('Please select a valid PNG file.');
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!file) {
      setError('Please select a file first.');
      return;
    }

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/png-to-jpg', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Conversion failed. Please try again.');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setConvertedFile(url);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto p-8 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-bold mb-4">PNG to JPG Converter</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700 mb-2">
            Select a PNG file
          </label>
          <input
            id="file-upload"
            name="file-upload"
            type="file"
            accept="image/png"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>
        <button
          type="submit"
          disabled={!file || isLoading}
          className="w-full bg-blue-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-600 disabled:bg-gray-400"
        >
          {isLoading ? 'Converting...' : 'Convert to JPG'}
        </button>
      </form>
      {error && <p className="mt-4 text-red-500">{error}</p>}
      {convertedFile && (
        <div className="mt-8 text-center">
          <h3 className="text-xl font-semibold mb-4">Conversion Successful!</h3>
          <img src={convertedFile} alt="Converted JPG" className="mx-auto mb-4 max-w-full h-auto rounded-lg shadow-md" />
          <a
            href={convertedFile}
            download={`${file?.name.replace('.png', '')}.jpg`}
            className="inline-block bg-green-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-600"
          >
            Download JPG
          </a>
        </div>
      )}
    </div>
  );
};

export default PngToJpgConverter;
