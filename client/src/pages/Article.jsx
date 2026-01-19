import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Typography, Tag, Button, Spin, message } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import axios from 'axios';

const { Title, Paragraph, Text } = Typography;

const Article = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        console.error('Error fetching article:', err);
        message.error('文章未找到');
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;
  if (!article) return <div style={{ textAlign: 'center', padding: '50px' }}>文章不存在</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} style={{ marginBottom: '20px' }}>
        返回
      </Button>
      <Title>{article.title}</Title>
      <div style={{ marginBottom: '20px' }}>
        <Text type="secondary">发布于: {new Date(article.createdAt).toLocaleDateString()}</Text>
        <span style={{ margin: '0 10px' }}>|</span>
        <Tag color="blue">{article.category}</Tag>
        {article.tags.map(tag => <Tag key={tag}>{tag}</Tag>)}
      </div>
      <Paragraph style={{ fontSize: '16px', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
        {article.content}
      </Paragraph>
    </div>
  );
};

export default Article;
