import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, message, Space } from 'antd';
import { ArrowLeftOutlined, SaveOutlined } from '@ant-design/icons';
import { addTodo, updateTodo } from '../features/todoSlice';

const { TextArea } = Input;

const TodoForm = () => {
  const { id } = useParams();
  const todos = useSelector(state => state.todos.todos);
  const currentUser = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const isEdit = Boolean(id);
  const todo = isEdit ? todos.find(t => t.id === id && t.userId === currentUser?.id) : null;

  useEffect(() => {
    if (isEdit && todo) {
      form.setFieldsValue({
        title: todo.title,
        content: todo.content,
      });
    }
  }, [isEdit, todo, form]);

  const onFinish = (values) => {
    try {
      if (isEdit) {
        dispatch(updateTodo({
          id: id,
          title: values.title,
          content: values.content,
          userId: currentUser.id,
        }));
        message.success('Cập nhật todo thành công!');
      } else {
        dispatch(addTodo({
          title: values.title,
          content: values.content,
          userId: currentUser.id,
        }));
        message.success('Thêm todo thành công!');
      }
      navigate('/home');
    } catch (error) {
      message.error('Có lỗi xảy ra!');
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
    message.error('Vui lòng kiểm tra lại thông tin!');
  };

  if (isEdit && !todo) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Không tìm thấy todo</h2>
        <Button type="primary" onClick={() => navigate('/home')}>
          Quay lại danh sách
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/home')}
          style={{ marginRight: '10px' }}
        >
          Quay lại
        </Button>
        <h1 style={{ display: 'inline-block', margin: 0 }}>
          {isEdit ? 'Chỉnh sửa Todo' : 'Thêm Todo mới'}
        </h1>
      </div>

      <Card>
        <Form
          form={form}
          name="todoForm"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="Tiêu đề"
            name="title"
            rules={[
              { required: true, message: 'Vui lòng nhập tiêu đề!' },
              { max: 100, message: 'Tiêu đề không được quá 100 ký tự!' }
            ]}
          >
            <Input placeholder="Nhập tiêu đề todo" />
          </Form.Item>

          <Form.Item
            label="Nội dung"
            name="content"
            rules={[
              { required: true, message: 'Vui lòng nhập nội dung!' },
              { max: 500, message: 'Nội dung không được quá 500 ký tự!' }
            ]}
          >
            <TextArea 
              rows={6} 
              placeholder="Nhập nội dung chi tiết của todo"
              showCount
              maxLength={500}
            />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 4, span: 20 }}>
            <Space>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                {isEdit ? 'Cập nhật' : 'Thêm mới'}
              </Button>
              <Button onClick={() => navigate('/home')}>
                Hủy
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default TodoForm;
