import React, { useState } from 'react';
import PrimeInfo from './components/PrimeInfo';
import ExampleSelector from './components/ExampleSelector';
import FactorTree from './components/FactorTree';

function App() {
  const [currentExample, setCurrentExample] = useState(60);
  const [inputValue, setInputValue] = useState('');

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(inputValue, 10);
    if (!isNaN(num) && num > 1) {
      setCurrentExample(num);
      setInputValue('');
    } else {
      alert("请输入一个大于 1 的有效数字！");
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1 className="title">质因数破解系统</h1>
        <p className="subtitle">系统就绪。输入数据并点击节点以向下破解结构。</p>
      </div>

      <PrimeInfo />

      <ExampleSelector 
        current={currentExample} 
        onSelect={setCurrentExample} 
      />

      {/* 自定义输入框 */}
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
          placeholder="输入要破解的数字 (例如 100)"
          style={{
            flex: 1,
            padding: '0.75rem 1rem',
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid #334155',
            borderRadius: '4px',
            color: '#e2e8f0',
            fontFamily: 'Roboto Mono, monospace',
            fontSize: '1rem',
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
          破解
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
        &gt; 系统提示：青色节点表示合成数字（合数），红色发光节点表示最终底层结构（质数）。
      </div>
    </div>
  );
}

export default App;
