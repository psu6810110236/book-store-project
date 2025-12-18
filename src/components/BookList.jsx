import { Space, Table, Button, Image, Tag, Typography, Tooltip } from 'antd';
import { RobotOutlined, EditOutlined, DeleteOutlined, LikeOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Text } = Typography;

export default function BookList(props) {
  const { t } = useTranslation();

  const columns = [
    {
      title: t('col_cover'),
      dataIndex: 'coverUrl',
      width: 80,
      render: (text) => <Image src={`http://localhost:3080/${text}`} height={60} fallback="https://via.placeholder.com/60" />,
    },
    { title: t('col_title'), dataIndex: 'title', key: 'title', minWidth: 150 },
    { title: t('col_author'), dataIndex: 'author', key: 'author', responsive: ['md'] },
    {
      title: t('col_cat'),
      dataIndex: 'category',
      key: 'category',
      render: (category) => <Tag color="blue">{category ? category.name : '-'}</Tag>,
    },
    { 
      title: t('col_price'), 
      dataIndex: 'price', 
      key: 'price',
      render: (price) => <Text strong>{price.toLocaleString()}</Text>
    },
    { 
      title: t('col_stock'), 
      dataIndex: 'stock', 
      key: 'stock', 
      responsive: ['sm'],
      render: (stock) => {
        if (stock === 0) return <Tag color="red">{t('stock_out')}</Tag>;
        if (stock < 5) return <Tag color="orange">{t('stock_low')}: {stock}</Tag>;
        return <Tag color="green">{stock} {t('stock_left')}</Tag>;
      }
    },
    {
      title: t('col_action'),
      key: 'action',
      render: (text, record) => (
        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <Space size="small">
             <Tooltip title="Ask Gemini AI">
                <Button 
                    size="small" 
                    icon={<RobotOutlined />} 
                    style={{ color: '#722ed1', borderColor: '#722ed1' }}
                    onClick={() => props.onAskAI(record)}
                >
                    AI Info
                </Button>
             </Tooltip>
             <Button size="small" type="primary" icon={<LikeOutlined />} onClick={() => props.onLiked(record)}>{record.likeCount}</Button>
          </Space>
          <Space size="small">
             <Button size="small" icon={<EditOutlined />} onClick={() => props.onEdit(record)}>Edit</Button>
             <Button size="small" danger icon={<DeleteOutlined />} onClick={() => props.onDeleted(record.id)} />
          </Space>
        </Space>
      ),
    }
  ];

  return <Table columns={columns} dataSource={props.data} rowKey="id" scroll={{ x: 800 }} />;
}