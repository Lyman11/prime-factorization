import React, { useState } from 'react';
import PrimeInfo from './components/PrimeInfo';
import ExampleSelector from './components/ExampleSelector';
import FactorTree from './components/FactorTree';
import { useLanguage } from './contexts/LanguageContext';

function App() {
  const [currentExample, setCurrentExample] = useState(60);
  const [inputValue, setInputValue] = useState('');
  const { t, toggleLanguage, language } = useLanguage();

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(inputValue, 10);
    if (!isNaN(num) && num > 1) {
      setCurrentExample(num);
      setInputValue('');
    } else {
      alert(t('app', 'alertInvalidInput'));
    }
  };

  return (
    <div className="app-container">
      {/* Language Toggle Button */}
      <button 
        onClick={toggleLanguage}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          padding: '0.5rem 1rem',
          backgroundColor: 'rgba(0, 240, 255, 0.1)',
          color: '#00f0ff',
          border: '1px solid #00f0ff',
          borderRadius: '4px',
          fontFamily: 'Roboto Mono, monospace',
          cursor: 'pointer',
          zIndex: 100,
          boxShadow: '0 0 10px rgba(0, 240, 255, 0.2)'
        }}
      >
        {t('app', 'langToggle')}
      </button>

      <div className="header">
        <h1 className="title">{t('app', 'title')}</h1>
        <p className="subtitle">{t('app', 'subtitle')}</p>
      </div>

      <PrimeInfo />

      <ExampleSelector 
        current={currentExample} 
        onSelect={setCurrentExample} 
      />

      <form onSubmit={handleCustomSubmit} style={{
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center',
        marginBottom: '2rem',
        width: '100%',
        maxWidth: '400px'
      }}>
        <input 
          type="number" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={t('app', 'customInputPlaceholder')}
          style={{
            flex: 1,
            padding: '0.75rem 1rem',
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid #334155',
            borderRadius: '4px',
            color: '#e2e8f0',
            fontFamily: 'Roboto Mono, monospace',
            fontSize: '0.9rem',
            outline: 'none',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)'
          }}
        />
        <button type="submit" style={{
          padding: '0 1.5rem',
          backgroundColor: '#ff0055',
          color: '#fff',
          borderRadius: '4px',
          border: 'none',
          fontFamily: 'Roboto Mono, monospace',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 0 10px rgba(255, 0, 85, 0.4)'
        }}>
          {t('app', 'submitBtn')}
        </button>
      </form>

      <div style={{
        backgroundColor: 'rgba(15, 23, 42, 0.4)',
        borderRadius: '8px',
        padding: '2rem',
        width: '100%',
        maxWidth: '1000px',
        minHeight: '600px',
        border: '1px solid #1e293b',
        boxShadow: 'inset 0 0 50px rgba(0, 0, 0, 0.5)',
        overflowX: 'auto',
        display: 'flex',
        justifyContent: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'linear-gradient(rgba(0, 240, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          pointerEvents: 'none',
          zIndex: 0
        }}></div>
        
        <FactorTree rootValue={currentExample} />
      </div>
      
      <div style={{ 
        marginTop: '2rem', 
        color: '#475569', 
        fontFamily: 'Roboto Mono, monospace', 
        fontSize: '0.9rem',
        textTransform: 'uppercase',
        letterSpacing: '1px'
      }}>
        {t('app', 'footerTip')}
      </div>
    </div>
  );
}

export default App;
