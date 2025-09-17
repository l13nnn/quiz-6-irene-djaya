"use client";

import { Breadcrumb, Layout, Menu } from 'antd';
import Link from 'next/link';

const { Header, Content } = Layout;

export default function Profile() {
  return (
    <Layout>
        <Header>
            <Menu
            theme="dark"
            mode="horizontal"
            defaultSelectedKeys={['profile']}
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
          <Breadcrumb style={{ margin: '16px 0' }}>
            <Breadcrumb.Item>
              <Link href="/">Home</Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>Profile</Breadcrumb.Item>
          </Breadcrumb>
          <div className="site-layout-content">This is the profile page. <br /> My name is Irene Djaya.</div>
        </Content>
    </Layout>
  );
}