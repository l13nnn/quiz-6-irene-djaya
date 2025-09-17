"use client";

import { Layout, Menu } from 'antd';
import Link from 'next/link';

const { Header, Content } = Layout;

export default function Home() {
  return (
    <Layout>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['home']}
          items={[
            {
              key: 'home',
              label: <Link href="/">Home</Link>,
            },
            {
              key: 'profile',
              label: <Link href="/profile">Profile</Link>,
            },
          ]}
        />
      </Header>
      <Content style={{ padding: '0 50px' }}>
        <div className="site-layout-content">Welcome! This is the homepage.</div>
      </Content>
    </Layout>
  );
}