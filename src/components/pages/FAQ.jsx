import React, { useState } from "react";
import info from '../../assets/images/icons/info.gif';

const FAQ = () => {
  const [qactive, setQactive] = useState(null);

  const items = [
    { id: 1,
      q: "What services does your company offer in the IT domain?",
      a: "At our company, we provide a comprehensive range of IT services including mobile & web apps, HR solutions, and staffing for IT & non-IT needs."
    },
    { id: 2,
      q: "Tell me about your HR solutions. How can they optimize my workforce management?",
      a: "Our HR solutions optimize workforce management from talent acquisition to performance management, saving time, fostering growth, and improving retention."
    },
    { id: 3,
      q: "How do you tailor your solutions to suit different industry verticals?",
      a: "We take a consultative approach, understanding your industry's nuances and regulations, ensuring solutions & staffing services are aligned with your sector."
    },
    { id: 4,
      q: "What's the process for engaging your IT and HR services?",
      a: "We start with consultation, then create tailored strategies and execute them efficiently, guiding you through every step for a seamless experience."
    }
  ];

  return (
    <section className="mt-10 mb-8 px-4 sm:px-6 md:px-12">
      <div className="flex flex-col text-center items-center justify-center 
      relative rounded-xl px-4 sm:px-6 md:px-12 py-12 overflow-hidden bg-bgshadow">

        {/* Info Banner */}
        <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md
         rounded-full flex 
        items-center gap-2 mb-4 text-sm sm:text-base">
          <img src={info} alt="info" className='w-8 h-8 sm:w-10 sm:h-10' />
          Read Answers
        </div>

        {/* Heading */}
        <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-text max-w-3xl mb-8'>
          Quick Answers For Your Important Questions
        </h1>

        {/* FAQ Items */}
        <div className="flex flex-col gap-4 w-full max-w-4xl mx-auto">
          {items.map((item) => {
            const isOpen = qactive === item.id;

            return (
              <div
                key={item.id}
                className={`w-full rounded-xl transition-all duration-300
                  ${isOpen ? "border border-[#d7fe33] bg-bg shadow-md p-6" : "bg-bg shadow-md p-4"}`}
              >
                {/* Header */}
                <div
                  onClick={() => setQactive(isOpen ? null : item.id)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <h3 className={`text-lg sm:text-xl font-semibold transition-colors duration-300
                     ${isOpen ? "text-lime-400" : "text-text"}`}>
                    {item.q}
                  </h3>

                  <div className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center
                   rounded-full transition-all
                   duration-300
                    ${isOpen ? "bg-lime-600/90 text-text text-xl" : "bg-lime-400 text-text text-xl"}`}>
                    {isOpen ? "-" : "+"}
                  </div>
                </div>

                <hr className={`${isOpen ? "border-gray-700 mt-3" : "hidden"}`} />

                {/* Body */}
                <div className={`transition-all duration-500 overflow-hidden ${isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"}`}>
                  <p className="text-text leading-relaxed sm:text-base text-sm">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
