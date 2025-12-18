import { useState } from 'react';
import { Button, Form, Input, Alert, Typography, Row, Col, Card } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import axios from 'axios';

const URL_AUTH = "/api/auth/login";
const { Title, Text } = Typography;

export default function LoginScreen(props) {
  const [isLoading, setIsLoading] = useState(false);
  const [errMsg, setErrMsg] = useState(null);

  const handleLogin = async (formData) => {
    try {
      setIsLoading(true);
      setErrMsg(null);
      const response = await axios.post(URL_AUTH, formData);
      const token = response.data.access_token;
      axios.defaults.headers.common = { 'Authorization': `bearer ${token}` };
      props.onLoginSuccess(token);
    } catch (err) {
      console.log(err);
      const message = err.response?.data?.message || err.message || 'Login failed';
      setErrMsg(Array.isArray(message) ? message[0] : message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Row style={{ minHeight: '100vh' }}>
      {/* --- ส่วนซ้าย: สีน้ำเงินเข้ม (Brand Color) --- */}
      <Col 
        xs={0} md={12} lg={14} 
        style={{ 
          background: 'linear-gradient(135deg, #1877f2 0%, #0056b3 100%)', // ปรับเป็นโทนฟ้า Facebook
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          padding: '40px',
          color: 'white'
        }}
      >
        <Title level={1} style={{ color: 'white', marginBottom: 10, fontSize: '3em' }}>Book Store</Title>
        <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 20 }}>
          Connect with your favorite books.
        </Text>
      </Col>

      {/* --- ส่วนขวา: สีฟ้าอ่อน (เหมือนพื้นหลัง Facebook) --- */}
      <Col 
        xs={24} md={12} lg={10} 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          background: '#f0f2f5', // สีพื้นหลังเทาอมฟ้า สบายตา
          padding: '20px'
        }}
      >
        <Card 
          bordered={false} 
          style={{ 
            width: '100%', 
            maxWidth: 420, 
            borderRadius: 10,
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)' // เงาบางๆ ให้ดูลอยขึ้นมา
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 30 }}>
             {/* หัวข้อสีฟ้า */}
            <Title level={2} style={{ color: '#1877f2', marginBottom: 5 }}>Login</Title>
            <Text type="secondary">Sign in to your account</Text>
          </div>

          {errMsg && (
            <Alert message={errMsg} type="error" showIcon style={{ marginBottom: 20 }} />
          )}

          <Form 
            onFinish={handleLogin} 
            autoComplete="off" 
            layout="vertical" 
            size="large"
          >
            <Form.Item
              name="username"
              rules={[{ required: true, message: 'Please enter username' }]}
            >
              <Input 
                prefix={<UserOutlined style={{ color: '#bfbfbf' }} />} 
                placeholder="Username" 
                style={{ borderRadius: 6 }}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please enter password' }]}
            >
              <Input.Password 
                prefix={<LockOutlined style={{ color: '#bfbfbf' }} />} 
                placeholder="Password" 
                style={{ borderRadius: 6 }}
              />
            </Form.Item>

            <Form.Item style={{ marginTop: 20 }}>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={isLoading} 
                block 
                style={{ 
                  height: 48, 
                  borderRadius: 6, 
                  fontSize: 18, 
                  fontWeight: 'bold', 
                  background: '#1877f2', // ปุ่มสีฟ้า Facebook
                  borderColor: '#1877f2'
                }}
              >
                Log In
              </Button>
            </Form.Item>
          </Form>

           <div style={{ textAlign: 'center', marginTop: 15 }}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                Demo User: <b>demo</b> | Pass: <b>1234</b>
              </Text>
          </div>
        </Card>
      </Col>
    </Row>
  );
}