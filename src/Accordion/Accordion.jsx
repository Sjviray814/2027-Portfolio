import React, { useState } from 'react';

const Accordion = ({ title, content }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="accordion-item border-b max-w-[90%]" style={{ borderColor: 'var(--border)' }}>
      <div
        style={{ color: isActive ? 'var(--accent)' : 'var(--muted)' }}
        className="accordion-title text-left cursor-pointer p-4 flex justify-between items-center transition-colors duration-300"
        onClick={() => setIsActive(!isActive)}
      >
        <div>{title}</div>
        <span className="text-3xl mono">{isActive ? '–' : '+'}</span>
      </div>

      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${isActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="p-2 text-left text font-normal text-base" style={{ color: '#d8d6cc' }}>
          {content}
        </div>
      </div>
    </div>
  );
};

export default Accordion;