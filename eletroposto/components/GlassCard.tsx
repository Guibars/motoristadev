import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  icon?: React.ReactNode;
  noPadding?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', title, icon, noPadding = false }) => {
  return (
    <div className={`glass-panel rounded-[30px] ${className} group`}>
      {/* The ::before and ::after pseudo elements in CSS now handle the border highlights */}
      
      <div className={`relative z-10 ${noPadding ? '' : 'p-6 md:p-8'}`}>
        {(title || icon) && (
          <div className="mb-6 flex items-center gap-3 pb-4 border-b border-white/5">
            {icon && <div className="text-primary p-2 bg-white/5 rounded-lg border border-white/5">{icon}</div>}
            {title && <h2 className="text-xl font-bold text-white tracking-wide">{title}</h2>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
};