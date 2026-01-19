import React, { useState, useEffect } from 'react';
import { List, Card, Tag, Typography } from 'antd';
import { Link } from 'react-router-dom';
import axios from 'axios';

const { Title, Paragraph } = Typography;

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/articles');
        setArticles(res.data);
      } catch (err) {
        console.error('Error fetching articles:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <Title level={2}>最新文章</Title>
      <List
        grid={{ gutter: 16, column: 1 }}
        dataSource={articles}
        loading={loading}
        renderItem={(item) => (
          <List.Item>
            <Card
              title={<Link to={`/article/${item._id}`}>{item.title}</Link>}
              extra={<span>{new Date(item.createdAt).toLocaleDateString()}</span>}
            >
              <Paragraph ellipsis={{ rows: 2 }}>{item.content}</Paragraph>
              <div>
                <Tag color="blue">{item.category}</Tag>
                {item.tags.map(tag => <Tag key={tag}>{tag}</Tag>)}
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default Home;
