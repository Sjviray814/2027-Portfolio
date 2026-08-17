import React, { useState } from 'react';
import ReactCardFlip from 'react-card-flip';
import './Project.css';

const Project = ({ title, content, year, technologies, link, image}) => {

    const [isFlipped, setIsFlipped] = useState(false);

    function showFront() {
        setIsFlipped(false);
    }
    function showBack() {
        setIsFlipped(true);
    }

  return (
    <ReactCardFlip flipDirection='horizontal' isFlipped={isFlipped}>
        <div style={{ backgroundImage:`url(${image})` }} className={`card bg-cover bg-no-repeat bg-center flex flex-col justify-between cursor-pointer`} onClick={showBack}>
            <div className='card-badge mono self-start ml-3 mt-3'>Click to flip</div>
            <div className='card-title-bar text mb-3 mx-3 flex flex-row justify-between items-center'>
                <div className='card-chip header font-semibold'>{title}</div>
                <div className='card-chip mono text-xs'>{year}</div>
            </div>
        </div>


        <div className='card card-back p-4 flex gap-4 flex-col cursor-pointer header' onClick={showFront}>
            <div className='text font-bold text-2xl header'>{title}</div>

            <div className='text text-sm text-left' style={{ color: '#d8d6cc' }}>
                {content}
                <a href={link} className="inline-flex items-center gap-1 underline cursor-pointer ml-1" style={{ color: 'var(--accent)' }} target='blank()'>
                See Project
                </a>
            </div>

            <div className='tech-container text-xs mono grid grid-cols-2 pr-5 gap-y-1' style={{ color: 'var(--muted)' }}>
                {technologies.map(tech => {
                    return <div key={tech}>{tech}</div>
                })}
            </div>
            </div>
    </ReactCardFlip>
  );
};

export default Project;