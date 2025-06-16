import { useState } from 'react';

const Accordion = ({ title, children, className }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`border ${isOpen ? 'border-sushi-400':'border-chicago-200'} border-chicago-200 rounded-lg ${className}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex justify-start items-center gap-x-4 px-4 py-4 text-left text-sm font-medium hover:bg-chicago-50 focus:outline-none rounded-t-lg ${isOpen ? 'rounded-t-lg':'rounded-lg'}`}
            >
                <svg
                    className={`w-5 h-5 transform transition-transform ${
                        isOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              {/*<svg className={`w-5 h-5`} viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg">*/}
              {/*  <path d="M8.97461 13.0608L4.65482 17.8608L0.99961 13.0608" stroke="black" strokeWidth="1.8" strokeLinecap="round"/>*/}
              {/*  <path d="M1 6.86104L5.31979 2.06104L8.975 6.86104" stroke="black" strokeWidth="1.8" strokeLinecap="round"/>*/}
              {/*</svg>*/}
              <span className="font-semibold">{title}</span>
            </button>
            {isOpen && (
                <div className={`px-4 py-2 text-gray-700 rounded-b-lg`}>
                    {children}
                </div>
            )}
        </div>
    );
};

export default Accordion;
