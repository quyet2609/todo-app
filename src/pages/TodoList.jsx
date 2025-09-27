import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Card, List, Button, Tag, Space, Empty, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined, CheckOutlined, CloseOutlined, LogoutOutlined } from '@ant-design/icons';
import { toggleTodoStatus, deleteTodo } from '../features/todoSlice';
import { logout } from '../features/authSlice';

const TodoList = () => {
  const todos = useSelector(state => state.todos.todos);
  const currentUser = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Lọc todo của user hiện tại
  const userTodos = todos.filter(todo => todo.userId === currentUser?.id);

  const handleToggleStatus = (id) => {
    dispatch(toggleTodoStatus({ id, userId: currentUser.id }));
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa todo này?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      onOk() {
        dispatch(deleteTodo({ id, userId: currentUser.id }));
      },
    });
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const getStatusColor = (status) => {
    return status === 'done' ? 'green' : 'red';
  };

  const getStatusText = (status) => {
    return status === 'done' ? 'Hoàn thành' : 'Chưa hoàn thành';
  };

  if (userTodos.length === 0) {
    return (
      <div>
        <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>Danh sách Todo của {currentUser?.email}</h1>
          <Space>
            <Button type="primary" onClick={() => navigate('/add')}>
              Thêm Todo
            </Button>
            <Button icon={<LogoutOutlined />} onClick={handleLogout}>
              Đăng xuất
            </Button>
          </Space>
        </div>
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <Empty 
            description="Chưa có todo nào"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" onClick={() => navigate('/add')}>
              Thêm todo đầu tiên
            </Button>
          </Empty>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Danh sách Todo của {currentUser?.email} ({userTodos.length})</h1>
        <Space>
          <Button type="primary" onClick={() => navigate('/add')}>
            Thêm Todo
          </Button>
          <Button icon={<LogoutOutlined />} onClick={handleLogout}>
            Đăng xuất
          </Button>
        </Space>
      </div>
      
      <List
        grid={{ gutter: 16, column: 1 }}
        dataSource={userTodos}
        renderItem={(todo) => (
          <List.Item>
            <Card
              title={
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{todo.title}</span>
                  <Tag color={getStatusColor(todo.status)}>
                    {getStatusText(todo.status)}
                  </Tag>
                </div>
              }
              extra={
                <Space>
                  <Button 
                    icon={<EyeOutlined />} 
                    onClick={() => navigate(`/detail/${todo.id}`)}
                  >
                    Xem
                  </Button>
                  <Button 
                    icon={<EditOutlined />} 
                    onClick={() => navigate(`/edit/${todo.id}`)}
                  >
                    Sửa
                  </Button>
                  <Button 
                    icon={todo.status === 'done' ? <CloseOutlined /> : <CheckOutlined />}
                    onClick={() => handleToggleStatus(todo.id)}
                    type={todo.status === 'done' ? 'default' : 'primary'}
                  >
                    {todo.status === 'done' ? 'Chưa hoàn thành' : 'Hoàn thành'}
                  </Button>
                  <Button 
                    icon={<DeleteOutlined />} 
                    danger
                    onClick={() => handleDelete(todo.id)}
                  >
                    Xóa
                  </Button>
                </Space>
              }
            >
              <p>{todo.content}</p>
              <div style={{ fontSize: '12px', color: '#666' }}>
                <p>Tạo lúc: {new Date(todo.createdAt).toLocaleString('vi-VN')}</p>
                <p>Cập nhật lúc: {new Date(todo.updatedAt).toLocaleString('vi-VN')}</p>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default TodoList;
