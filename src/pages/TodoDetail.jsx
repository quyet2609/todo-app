import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Tag, Space, Descriptions, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, ArrowLeftOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { toggleTodoStatus, deleteTodo } from '../features/todoSlice';

const TodoDetail = () => {
  const { id } = useParams();
  const todos = useSelector(state => state.todos.todos);
  const currentUser = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const todo = todos.find(t => t.id === id && t.userId === currentUser?.id);

  if (!todo) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Không tìm thấy todo</h2>
        <Button type="primary" onClick={() => navigate('/home')}>
          Quay lại danh sách
        </Button>
      </div>
    );
  }

  const handleToggleStatus = () => {
    dispatch(toggleTodoStatus({ id: todo.id, userId: currentUser.id }));
  };

  const handleDelete = () => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa todo này?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      onOk() {
        dispatch(deleteTodo({ id: todo.id, userId: currentUser.id }));
        navigate('/home');
      },
    });
  };

  const getStatusColor = (status) => {
    return status === 'done' ? 'green' : 'red';
  };

  const getStatusText = (status) => {
    return status === 'done' ? 'Hoàn thành' : 'Chưa hoàn thành';
  };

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
        <Space>
          <Button 
            icon={<EditOutlined />} 
            onClick={() => navigate(`/edit/${todo.id}`)}
          >
            Chỉnh sửa
          </Button>
          <Button 
            icon={todo.status === 'done' ? <CloseOutlined /> : <CheckOutlined />}
            onClick={handleToggleStatus}
            type={todo.status === 'done' ? 'default' : 'primary'}
          >
            {todo.status === 'done' ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu hoàn thành'}
          </Button>
          <Button 
            icon={<DeleteOutlined />} 
            danger
            onClick={handleDelete}
          >
            Xóa
          </Button>
        </Space>
      </div>

      <Card title={todo.title}>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Tiêu đề">
            {todo.title}
          </Descriptions.Item>
          <Descriptions.Item label="Nội dung">
            {todo.content}
          </Descriptions.Item>
          <Descriptions.Item label="Trạng thái">
            <Tag color={getStatusColor(todo.status)}>
              {getStatusText(todo.status)}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Ngày tạo">
            {new Date(todo.createdAt).toLocaleString('vi-VN')}
          </Descriptions.Item>
          <Descriptions.Item label="Ngày cập nhật">
            {new Date(todo.updatedAt).toLocaleString('vi-VN')}
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};

export default TodoDetail;
