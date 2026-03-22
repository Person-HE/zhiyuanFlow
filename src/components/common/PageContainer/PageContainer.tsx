import React from 'react';
import './PageContainer.css';

interface PageContainerProps {
  children: React.ReactNode;
  title?: string;
}

const PageContainer: React.FC<PageContainerProps> = ({ children, title }) => {
  return (
    <div className="page-container">
      {title && <h1 className="page-title">{title}</h1>}
      <div className="page-content">{children}</div>
    </div>
  );
};

export default PageContainer;