import React, { useState } from 'react';
import { Layout, Menu } from 'antd';
import PokemonList from './components/PokemonList';
import Collection from './components/Collection';
import BattleArena from './components/BattleArena';

const { Header, Content, Sider } = Layout;

function App() {
  const [selectedMenu, setSelectedMenu] = useState('list');

  const menuItems = [
    { key: 'list', label: 'Список покемонов' },
    { key: 'collection', label: 'Моя коллекция' },
    { key: 'arena', label: 'Боевая арена' },
  ];

  const renderContent = () => {
    switch (selectedMenu) {
      case 'collection':
        return <Collection />;
      case 'arena':
        return <BattleArena />;
      default:
        return <PokemonList />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
        🎮 Покемон Коллекция
      </Header>
      <Layout>
        <Sider width={200} theme="light">
          <Menu
            mode="inline"
            selectedKeys={[selectedMenu]}
            items={menuItems}
            onClick={({ key }) => setSelectedMenu(key)}
            style={{ height: '100%' }}
          />
        </Sider>
        <Layout style={{ padding: '20px' }}>
          <Content style={{ background: '#fff', padding: 20, borderRadius: 8 }}>
            {renderContent()}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}

export default App;