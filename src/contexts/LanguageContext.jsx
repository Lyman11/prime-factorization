import React, { createContext, useState, useContext } from 'react';

const translations = {
  zh: {
    app: {
      title: '质因数破解系统',
      subtitle: '系统就绪。输入数据并点击节点以向下破解结构。',
      customInputPlaceholder: '输入要破解的数字 (例如 100)',
      submitBtn: '破解',
      alertInvalidInput: '请输入一个大于 1 的有效数字！',
      footerTip: '> 系统提示：青色节点表示合成数字（合数），红色发光节点表示最终底层结构（质数）。',
      langToggle: 'EN'
    },
    selector: {
      dataPrefix: '数据_'
    },
    primeInfo: {
      title: '系统定义：质数（Prime）',
      p1: '[底层数据节点] 质数是构成所有自然数的“底层建筑模块”。',
      p2: '它是一个严格大于 1 的自然数，并且具有极高的加密特性：它只能被 1 和它自己整除。',
      p3: '// 核心序列：[2, 3, 5, 7, 11...] 均为不可分割的质数节点。',
      p4: '// 注意：像 4 或 6 这样的合数（Composite），系统允许您点击它们以继续向下破解分解。'
    },
    tree: {
      primeTooltip: 'PRIME_DETECTED',
      compositeTooltip: 'CLICK_TO_DECRYPT'
    }
  },
  en: {
    app: {
      title: 'PRIME_FACTORIZATION',
      subtitle: 'System ready. Input data and click nodes to decrypt structures.',
      customInputPlaceholder: 'Enter number to decrypt (e.g. 100)',
      submitBtn: 'DECRYPT',
      alertInvalidInput: 'Please enter a valid number greater than 1!',
      footerTip: '> LOG: Cyan nodes represent composite numbers. Red nodes indicate prime targets.',
      langToggle: '中'
    },
    selector: {
      dataPrefix: 'DATA_'
    },
    primeInfo: {
      title: 'System.Prime_Definition',
      p1: '[PRIME_NUMBER] The fundamental building blocks of integers.',
      p2: 'A prime number is a natural number strictly greater than 1 with exactly two divisors: 1 and itself.',
      p3: '// Sequence: [2, 3, 5, 7, 11...] are primes.',
      p4: '// Entities like 4 or 6 are COMPOSITES and can be decrypted further.'
    },
    tree: {
      primeTooltip: 'PRIME_DETECTED',
      compositeTooltip: 'CLICK_TO_DECRYPT'
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('zh');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'zh' ? 'en' : 'zh');
  };

  const t = (section, key) => {
    return translations[language][section][key];
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
