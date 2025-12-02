import React, { useState } from 'react';


const App = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submissionStatus, setSubmissionStatus] = useState(null); 
  
  const [isLoading, setIsLoading] = useState(false); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionStatus(null);
    setIsLoading(true); 

    const apiEndpoint = 'https://jsonplaceholder.typicode.com/posts'; 

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log('API Response Success:', await response.json());
        setSubmissionStatus('success');
        
        setFormData({
          name: '',
          email: '',
          message: '',
        });

      } else {
        console.error('API Response Error Status:', response.status);
        setSubmissionStatus('error');
      }

    } catch (error) {
      console.error('Network or Fetch Error:', error);
      setSubmissionStatus('error');

    } finally {
      setIsLoading(false); 
    }
  };

  
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-2xl">
       

        {submissionStatus === 'success' && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-md" role="alert">
            <p className="font-bold">Success!</p>
            <p>Your message has been sent successfully to the API. We will respond soon.</p>
          </div>
        )}
        {submissionStatus === 'error' && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md" role="alert">
            <p className="font-bold">Error!</p>
            <p>There was an issue sending your message to the API. Please try again later.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
           
              disabled={isLoading}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base transition duration-150 ease-in-out"
            />
          </div>

          {/* Email Address Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base transition duration-150 ease-in-out"
            />
          </div>

          {/* Message Textarea */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows="5"
              placeholder="Write your message..."
              required
              value={formData.message}
              onChange={handleChange}
              disabled={isLoading}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base transition duration-150 ease-in-out resize-none"
            />
          </div>

         
          <button
            type="submit"
            disabled={isLoading} 
            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-medium text-white transition duration-150 ease-in-out ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500' 
            }`}
          >
            {isLoading ? (
              
              <div className="flex items-center">
               
                Sending...
              </div>
            ) : (
              'Send Message'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;