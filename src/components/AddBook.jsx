import { Button, Form, Select, Input, InputNumber, Row, Col } from 'antd';

export default function AddBook(props) {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    props.onBookAdded(values);
    form.resetFields();
  };

  return (
    <Form form={form} layout="vertical" onFinish={onFinish}>
      <Row gutter={[16, 0]}> 
        
        <Col xs={24} sm={12} md={6}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input placeholder="Book Title" />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Form.Item name="author" label="Author" rules={[{ required: true }]}>
            <Input placeholder="Author Name" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={8} md={4}>
          <Form.Item name="price" label="Price" rules={[{ required: true }]}>
            <InputNumber placeholder="0.00" style={{ width: '100%' }} />
          </Form.Item>
        </Col>

        <Col xs={12} sm={8} md={4}>
          <Form.Item name="stock" label="Stock" rules={[{ required: true }]}>
            <InputNumber placeholder="0" style={{ width: '100%' }} />
          </Form.Item>
        </Col>

        <Col xs={24} sm={8} md={4}>
          <Form.Item name="categoryId" label="Category" rules={[{ required: true }]}>
            <Select 
              allowClear 
              options={props.categories} 
              placeholder="Select"
            />
          </Form.Item>
        </Col>

      </Row>
      
      <Row>
        <Col span={24} style={{ textAlign: 'right' }}>
          <Button type="primary" htmlType="submit" block={false} style={{ minWidth: 100 }}>
            Add Book
          </Button>
        </Col>
      </Row>
    </Form>
  );
}