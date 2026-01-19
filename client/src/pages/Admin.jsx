import React from 'react';
import { Form, Input, Button, Select, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const { TextArea } = Input;

const Admin = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      // Split tags string into array
      const tags = values.tags ? values.tags.split(',').map(tag => tag.trim()) : [];
      await axios.post('http://localhost:5000/api/articles', {
        ...values,
        tags
      });
      message.success('文章发布成功');
      form.resetFields();
      navigate('/');
    } catch (err) {
      console.error('Error posting article:', err);
      message.error('发布失败');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>发布新文章</h2>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="title" label="标题" rules={[{ required: true, message: '请输入标题' }]}>
          <Input placeholder="文章标题" />
        </Form.Item>
        <Form.Item name="category" label="分类" initialValue="General">
          <Select>
            <Select.Option value="General">通用</Select.Option>
            <Select.Option value="Tech">技术</Select.Option>
            <Select.Option value="Life">生活</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="tags" label="标签 (逗号分隔)">
          <Input placeholder="React, Nodejs, Blog" />
        </Form.Item>
        <Form.Item name="content" label="内容" rules={[{ required: true, message: '请输入内容' }]}>
          <TextArea rows={10} placeholder="文章内容..." />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            发布
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Admin;
