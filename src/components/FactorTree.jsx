import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { isPrime, getFirstFactor } from '../utils/primes';
import { useLanguage } from '../contexts/LanguageContext';

const TreeNode = ({ value, id, onSplit }) => {
  const isPrimeNum = isPrime(value);
  const [hasSplit, setHasSplit] = useState(false);
  const [children, setChildren] = useState(null);
  const { t } = useLanguage();

  useEffect(() => {
    setHasSplit(false);
    setChildren(null);
  }, [value, id]);

  const handleNodeClick = () => {
    if (isPrimeNum || hasSplit) return;
    
    const factor1 = getFirstFactor(value);
    const factor2 = value / factor1;
    
    setHasSplit(true);
    setChildren({ left: factor1, right: factor2 });
    if (onSplit) onSplit();
  };

  return (
    <li>
      <motion.div
        layout
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`node-circle ${isPrimeNum ? 'prime' : 'composite'} ${!isPrimeNum && !hasSplit ? 'clickable' : ''}`}
        onClick={handleNodeClick}
        title={isPrimeNum ? t('tree', 'primeTooltip') : hasSplit ? "" : t('tree', 'compositeTooltip')}
        style={{ margin: '0 auto' }}
      >
        {value}
      </motion.div>

      <AnimatePresence>
        {hasSplit && children && (
          <motion.ul
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <TreeNode value={children.left} id={`${id}-L`} />
            <TreeNode value={children.right} id={`${id}-R`} />
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

const FactorTree = ({ rootValue }) => {
  return (
    <div className="tree">
      <ul>
        <TreeNode key={rootValue} value={rootValue} id="root" />
      </ul>
    </div>
  );
};

export default FactorTree;
