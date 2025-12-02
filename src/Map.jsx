
import React from 'react';

const Map = () => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Location</h2>
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.315552433125!2d-0.1277583842303269!3d51.507350979635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604ce3da442a5%3A0x395a5161645203a5!2sLondon%2C%20UK!5e0!3m2!1sen!2s!4v1678886483086!5m2!1sen!2s"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps Location of Etrend Store" ></iframe>
      </div>
    </div>
  );
};

export default Map;
