import { RouterProvider } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { ToastProvider } from './components/common/Toast/Toast';
import { router } from './router';
import './index.css';

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </ConfigProvider>
  );
}

export default App;