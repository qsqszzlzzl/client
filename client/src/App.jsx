import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu, ConfigProvider } from 'antd';
import { HomeOutlined, EditOutlined, UserOutlined } from '@ant-design/icons';
import Home from './pages/Home';
import Article from './pages/Article';
import Admin from './pages/Admin';
import './App.css';

const { Header, Content, Footer } = Layout;

function App() {
  const menuItems = [
    { key: '/', icon: <HomeOutlined />, label: <Link to="/">首页</Link> },
    { key: '/admin', icon: <EditOutlined />, label: <Link to="/admin">发布文章</Link> },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
        },
      }}
    >
      <Router>
        <Layout className="layout" style={{ minHeight: '100vh' }}>
          <Header style={{ display: 'flex', alignItems: 'center' }}>
            <div className="logo" style={{ color: 'white', fontSize: '20px', fontWeight: 'bold', marginRight: '40px' }}>
              My Blog
            </div>
            <Menu
              theme="dark"
              mode="horizontal"
              defaultSelectedKeys={['/']}
              items={menuItems}
              style={{ flex: 1, minWidth: 0 }}
            />
          </Header>
          <Content style={{ padding: '0 50px', marginTop: '20px' }}>
            <div style={{ background: '#fff', padding: '24px', minHeight: '280px', borderRadius: '8px' }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/article/:id" element={<Article />} />
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </div>
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            Personal Blog ©{new Date().getFullYear()} Created by Trae
          </Footer>
        </Layout>
      </Router>
    </ConfigProvider>
  );
}

export default App;
