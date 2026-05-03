import React from 'react';
import { Terminal, Database } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const PrimeInfo = () => {
  const { t } = useLanguage();

  return (
    <div style={{
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      padding: '1.5rem',
      borderRadius: '8px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(0, 240, 255, 0.05)',
      maxWidth: '650px',
      margin: '0 auto 2rem auto',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '1.5rem',
      border: '1px solid #1e293b',
      borderLeft: '4px solid #ff0055',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{
        backgroundColor: 'rgba(255, 0, 85, 0.1)',
        padding: '0.75rem',
        borderRadius: '8px',
        color: '#ff0055',
        border: '1px solid rgba(255, 0, 85, 0.3)'
      }}>
        <Database size={28} />
      </div>
      <div>
        <h3 style={{ 
          fontSize: '1.2rem', 
          color: '#e2e8f0', 
          marginBottom: '0.75rem', 
          fontFamily: 'Roboto Mono, monospace',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textTransform: 'uppercase'
        }}>
          <Terminal size={16} color="#00f0ff" />
          {t('primeInfo', 'title')}
        </h3>
        <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#94a3b8' }}>
          <strong>{t('primeInfo', 'p1').split(' ')[0]}</strong> {t('primeInfo', 'p1').split(' ').slice(1).join(' ')}<br/>
          {t('primeInfo', 'p2')}<br/>
          <span style={{ color: '#00f0ff' }}>{t('primeInfo', 'p3')}</span><br/>
          <span style={{ color: '#64748b' }}>{t('primeInfo', 'p4')}</span>
        </p>
      </div>
    </div>
  );
};

export default PrimeInfo;
