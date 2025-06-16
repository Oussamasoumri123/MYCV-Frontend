import axios from '../../../httpCommon';
import React from 'react';
import { useState } from 'react';
/*
@Author: Anas ZAGHOUANI
@Description: Contact section of the about us page
*/

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/contact', formData);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
    } catch (error) {
      console.error('Error sending email:', error.response.data);
      
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <div className="container my-24 mx-auto md:px-6">
      {/* Section: Design Block */}
      <section className="mb-32 text-center">
        <div className="py-12 md:px-12">
          <div className="container mx-auto xl:px-32">
            <div className="grid items-center lg:grid-cols-2">
              <div className="mb-12 md:mt-12 lg:mt-0 lg:mb-0">
                <div
                  className="relative  z-[1] block rounded-lg bg-[hsla(0,0%,36.08%,0.8)] px-6 py-12 shadow-black/20  backdrop-blur-[30px] dark:bg-[hsla(0,0%,36.08%,0.8)] dark:shadow-black/20 md:px-12 lg:-mr-14"
                >
                  <h2 className="mb-12 text-3xl font-bold text-white">Contactez nous</h2>
                  <form onSubmit={handleSubmit}>
                    <label htmlFor="exampleInput90"
                      className="relative block mb-5 overflow-hidden border-b border-white/70 bg-transparent pt-3"
                    >
                      <input
                        type="text"
                        className="peer h-8 w-full text-white border-none bg-transparent p-0 placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        id="exampleInput90"
                        placeholder="Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      <span
                        className="absolute start-0 top-2 cursor-text -translate-y-1/2 text-xs text-white transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold" 
                      >
                        Nom
                      </span>
                    </label>

                    {/* Input for Email */}
                    <label htmlFor="exampleInput91"
                      className="relative block mb-5 overflow-hidden border-b border-white/70 bg-transparent pt-3"
                    >
                      <input
                        type="email"
                        className="peer h-8 w-full text-white border-none bg-transparent p-0 placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        id="exampleInput91"
                        placeholder="Email address"
                        name="email" value={formData.email}
                        onChange={handleChange}

                      />
                      <span
                        className="absolute start-0 top-2 cursor-text -translate-y-1/2 text-xs text-white transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold"
                      >
                        Adresse Email
                      </span>
                    </label>
                    {/* Input for Subject */}
                    <label htmlFor="exampleInput92"
                      className="relative block mb-5 overflow-hidden border-b border-white/70 bg-transparent pt-3"
                    >
                      <input
                        type="text"
                        className="peer h-8 w-full text-white border-none bg-transparent p-0 placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        id="exampleInput92"
                        placeholder="Subject"
                        name="subject" value={formData.subject}
                        onChange={handleChange}

                      />
                      <span
                        className="absolute start-0 top-2 cursor-text -translate-y-1/2 text-xs text-white transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold"
                      >
                        Sujet
                      </span>
                    </label>
                    {/* Textarea for Message */}

                    <label htmlFor="exampleFormControlTextarea1"
                      className="relative block mb-5 overflow-hidden border-b bg-white/5 border-white/70 pt-3"
                    >
                      <textarea
                      name="message" value={formData.message} onChange={handleChange}
                        className="peer resize-none w-full text-white border-none bg-transparent p-0 placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        id="exampleFormControlTextarea1"
                        rows="4"
                        
                      ></textarea>
                      <span
                        className="absolute start-0 top-2 cursor-text -translate-y-1/2 text-xs text-white transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold"
                      >
                        Message
                      </span>
                    </label>
                    {/* Button to submit the form */}
                    <button
                      type="submit"
                      data-te-ripple-init
                      data-te-ripple-color="light"
                      className="inline-block w-full mt-10 rounded bg-[rgba(147,168,76,0.8)] px-6 pt-2.5 pb-2 text-xs font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_rgbargba(147,168,76,0.5)] transition duration-150 ease-in-out hover:bg-primary-600 hover:shadow-[0_8px_9px_-4px_rgba(147,168,76,0.2),0_4px_18px_0_rgba(147,168,76,0.1)] focus:bg-[rgba(147,168,76,0.6)] focus:shadow-[0_8px_9px_-4px_rgba(147,168,76,0.2),0_4px_18px_0_rgba(147,168,76,0.1)] focus:outline-none focus:ring-0 active:bg-primary-700 active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)]  dark:shadow-[0_4px_9px_-4px_rgbargba(147,168,76,0.5)] dark:hover:shadow-[0_8px_9px_-4px_rgba(147,168,76,0.2),0_4px_18px_0_rgba(147,168,76,0.1)] dark:focus:shadow-[0_8px_9px_-4px_rgba(147,168,76,0.2),0_4px_18px_0_rgba(147,168,76,0.1)] dark:active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] lg:mb-0"
                    >
                      Envoyer
                    </button>
                  </form>
                </div>
              </div>
              <div className="md:mb-12 lg:mb-0">
                <div className="relative h-[790px] rounded-lg shadow-lg shadow-black/20 dark:shadow-black/20">
                  {/* Google Maps Embed */}
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.0944455604636!2d10.240682376565765!3d36.840214072235824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd35ba09a86485%3A0x46ce2ca5a2442035!2sTeamwill%20Consulting%20Tunisie!5e0!3m2!1sfr!2stn!4v1703836077296!5m2!1sfr!2stn&layer=c"
                    className="absolute left-0 top-0 h-full w-full rounded-lg"
                    frameBorder="0"
                    allowFullScreen
                    title="Google Maps"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
