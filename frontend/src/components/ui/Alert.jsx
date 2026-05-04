import React from 'react';

const Alert = ({ type = 'info', title, message, children, onClose, className = '' }) => {
  const typeClasses = {
    success: {
      container: 'bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800',
      title: 'text-green-900 dark:text-green-100',
      message: 'text-green-700 dark:text-green-200',
      icon: '✓',
      iconBg: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
    },
    error: {
      container: 'bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800',
      title: 'text-red-900 dark:text-red-100',
      message: 'text-red-700 dark:text-red-200',
      icon: '✕',
      iconBg: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400',
    },
    warning: {
      container: 'bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800',
      title: 'text-orange-900 dark:text-orange-100',
      message: 'text-orange-700 dark:text-orange-200',
      icon: '⚠',
      iconBg: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400',
    },
    info: {
      container: 'bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800',
      title: 'text-blue-900 dark:text-blue-100',
      message: 'text-blue-700 dark:text-blue-200',
      icon: 'ℹ',
      iconBg: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
    },
  };

  const styles = typeClasses[type];

  return (
    <div className={`${styles.container} rounded-lg p-4 flex gap-4 items-start ${className}`}>
      <div className={`${styles.iconBg} rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold text-sm`}>
        {styles.icon}
      </div>
      <div className="flex-1">
        {title && <h3 className={`${styles.title} font-semibold mb-1`}>{title}</h3>}
        {message && <p className={styles.message}>{message}</p>}
        {children}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert;