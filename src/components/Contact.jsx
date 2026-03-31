import React from "react";
import { Mail, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Contact Us</h2>

        <div className="mt-8 flex flex-col items-center gap-5 text-lg text-gray-700">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5" />
            <span>contact@bikezone.com</span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5" />
            <span>+63 912 345 6789</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;