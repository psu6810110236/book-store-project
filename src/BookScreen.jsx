import { useState, useEffect } from 'react';
import { Spin, Button, Modal, Layout, Card, Typography, Input, Select, Space, Segmented } from 'antd';
import { LogoutOutlined, ExclamationCircleOutlined, BookOutlined, PlusOutlined, SearchOutlined, FilterOutlined, SortAscendingOutlined, RobotOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import EditBook from './components/EditBook';
import axios from 'axios';

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;

axios.defaults.baseURL = "http://localhost:3000";
const URL_BOOK = "/api/book";

function BookScreen(props) {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [bookData, setBookData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [filterCategory, setFilterCategory] = useState(null);
  const [sortBy, setSortBy] = useState('newest');

  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [currentBookName, setCurrentBookName] = useState('');

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(URL_BOOK);
      setBookData(response.data);
    } catch (err) { console.log(err); }
    finally { setLoading(false); }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("/api/book-category");
      setCategories(response.data.map(c => ({ label: c.name, value: c.id })));
    } catch (err) { console.log(err); }
  };

  const handleAddBook = async (book) => {
    setLoading(true);
    try {
      await axios.post(URL_BOOK, book);
      fetchBooks();
    } catch (err) { console.log(err); }
    finally { setLoading(false); }
  };

  const handleLikeBook = async (book) => {
    try {
      await axios.post(`${URL_BOOK}/${book.id}/like`);
      fetchBooks();
    } catch (err) { console.log(err); }
  };

  const handleDeleteBook = async (id) => {
    try {
      await axios.delete(`${URL_BOOK}/${id}`);
      fetchBooks();
    } catch (err) { console.log(err); }
  };

  const handleUpdateBook = async (values) => {
    try {
      const { id, category, createdAt, updatedAt, ...rest } = values;
      await axios.patch(`${URL_BOOK}/${editItem.id}`, rest);
      fetchBooks();
      setEditItem(null);
    } catch (err) { console.log(err); }
  };

  const handleAskAI = async (book) => {
    setAiModalOpen(true);
    setAiLoading(true);
    setAiResult('');
    setCurrentBookName(book.title);
    try {
      const response = await axios.post('/api/ai/ask', {
        title: book.title,
        author: book.author
      });
      setAiResult(response.data.result);
    } catch (err) {
      setAiResult("Sorry, AI cannot analyze this book right now.");
    } finally {
      setAiLoading(false);
    }
  };

  const confirmLogout = () => {
    Modal.confirm({
      title: t('logout_confirm'),
      icon: <ExclamationCircleOutlined />,
      content: t('logout_msg'),
      okText: t('btn_logout'),
      okType: 'danger',
      cancelText: t('btn_cancel'),
      onOk: props.onLogout
    });
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, []);

  const filteredBooks = bookData
    .filter(item => {
      const matchText = item.title.toLowerCase().includes(searchText.toLowerCase()) ||
                        item.author.toLowerCase().includes(searchText.toLowerCase());
      const matchCategory = filterCategory ? item.categoryId === filterCategory : true;
      return matchText && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      if (sortBy === 'name') return a.title.localeCompare(b.title);
      if (sortBy === 'like') return b.likeCount - a.likeCount;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Header style={{ 
        background: 'linear-gradient(135deg, #1877f2 0%, #0056b3 100%)', 
        padding: '0 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        position: 'sticky', top: 0, zIndex: 1000
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <BookOutlined style={{ fontSize: 20, color: 'white' }} />
          <Title level={5} style={{ color: 'white', margin: 0, fontSize: '1.1rem' }}>{t('app_name')}</Title>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Segmented 
            options={[
              { label: 'EN', value: 'en' },
              { label: 'TH', value: 'th' }
            ]}
            value={i18n.language}
            onChange={changeLanguage}
            size="small"
          />
          <Button type="text" icon={<LogoutOutlined />} onClick={confirmLogout} style={{ color: 'white' }}>
            <span className="responsive-hide">{t('btn_logout')}</span>
          </Button>
        </div>
      </Header>

      <Content style={{ padding: '16px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          
          <Card 
            title={<span><PlusOutlined /> {t('add_book')}</span>} 
            bordered={false} 
            style={{ marginBottom: 16, borderRadius: 8, boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
          >
            <AddBook onBookAdded={handleAddBook} categories={categories} />
          </Card>

          <Card 
            bordered={false} 
            style={{ borderRadius: 8, boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
            bodyStyle={{ padding: 0 }}
          >
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                <Title level={4} style={{ margin: 0 }}>{t('inventory')}</Title>
                
                <Space wrap>
                  <Input 
                    placeholder={t('search_ph')} 
                    prefix={<SearchOutlined style={{ color: '#ccc' }} />} 
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    style={{ width: 160 }}
                    allowClear
                  />
                  
                  <Select
                    placeholder={t('filter_cat')}
                    style={{ width: 140 }}
                    allowClear
                    onChange={(value) => setFilterCategory(value)}
                    options={categories}
                    suffixIcon={<FilterOutlined />}
                  />

                  <Select
                    defaultValue="newest"
                    style={{ width: 150 }}
                    onChange={(value) => setSortBy(value)}
                    suffixIcon={<SortAscendingOutlined />}
                    options={[
                      { value: 'newest', label: t('sort_newest') },
                      { value: 'priceAsc', label: t('sort_price_low') },
                      { value: 'priceDesc', label: t('sort_price_high') },
                      { value: 'name', label: t('sort_name') },
                      { value: 'like', label: t('sort_like') },
                    ]}
                  />
                </Space>
              </div>

              <Spin spinning={loading}>
                <BookList 
                  data={filteredBooks} 
                  onLiked={handleLikeBook} 
                  onDeleted={handleDeleteBook}
                  onEdit={(book) => setEditItem(book)}
                  onAskAI={handleAskAI}
                />
              </Spin>
            </div>
          </Card>

        </div>
      </Content>

      <EditBook 
        isOpen={!!editItem}
        item={editItem}
        categories={categories}
        onCancel={() => setEditItem(null)}
        onSave={handleUpdateBook}
      />

      <Modal
        title={<span><RobotOutlined style={{ color: '#1890ff', marginRight: 8 }} /> Gemini AI: {currentBookName}</span>}
        open={aiModalOpen}
        onCancel={() => setAiModalOpen(false)}
        footer={[<Button key="close" onClick={() => setAiModalOpen(false)}>Close</Button>]}
      >
        <Spin spinning={aiLoading} tip="Gemini is thinking...">
          <Paragraph style={{ whiteSpace: 'pre-line', marginTop: 10 }}>
            {aiResult}
          </Paragraph>
        </Spin>
      </Modal>

    </Layout>
  );
}

export default BookScreen;