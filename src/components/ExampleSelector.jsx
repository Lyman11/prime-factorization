import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const examples = [60, 75, 84, 5865];

const ExampleSelector = ({ current, onSelect }) => {
  const { t } = useLanguage();

  return (
    <div style={{
      display: 'flex',
      gap: '1.5rem',
      justifyContent: 'center',
      marginBottom: '2rem',
      flexWrap: 'wrap'
    }}>
      {examples.map((num) => (
        <button
          key={num}
          onClick={() => onSelect(num)}
          style={{
            fontSize: '1.2rem',
            padding: '0.5rem 1.5rem',
            borderRadius: '4px',
            backgroundColor: current === num ? 'rgba(0, 240, 255, 0.1)' : 'transparent',
            color: current === num ? '#00f0ff' : '#64748b',
            border: `1px solid ${current === num ? '#00f0ff' : '#334155'}`,
            boxShadow: current === num ? '0 0 15px rgba(0, 240, 255, 0.3), inset 0 0 10px rgba(0, 240, 255, 0.1)' : 'none',
            transform: current === num ? 'scale(1.05)' : 'scale(1)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={(e) => {
            if (current !== num) {
              e.currentTarget.style.color = '#e2e8f0';
              e.currentTarget.style.borderColor = '#94a3b8';
            }
          }}
          onMouseLeave={(e) => {
            if (current !== num) {
              e.currentTarget.style.color = '#64748b';
              e.currentTarget.style.borderColor = '#334155';
            }
          }}
        >
          {current === num && (
            <span style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '2px',
              height: '100%',
              backgroundColor: '#00f0ff',
              boxShadow: '0 0 10px #00f0ff'
            }}></span>
          )}
          {t('selector', 'dataPrefix')}{num}
        </button>
      ))}
    </div>
  );
};

export default ExampleSelector;
