import { Layout } from 'antd'
import Home from './home'

const { Header, Content } = Layout

export default function App() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: 18 }}>
        Visor de JSON
      </Header>

      <Content style={{ padding: 20 }}>
        <Home />
      </Content>
    </Layout>
  )
}