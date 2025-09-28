import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Card, List, Button, Tag, Space, Empty, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined, CheckOutlined, CloseOutlined, LogoutOutlined } from '@ant-design/icons';
import { toggleTodoStatus, deleteTodo } from '../features/todoSlice';
import { logout } from '../features/authSlice';
import '../styles/TodoList.css';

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
      <div className="todo-container">
        <div className="todo-header">
          <h1 className="todo-title">Danh sách Todo của {currentUser?.email}</h1>
          <div className="todo-actions">
            <Button 
              type="primary" 
              className="todo-add-btn"
              onClick={() => navigate('/add')}
            >
              Thêm Todo
            </Button>
            <Button 
              icon={<LogoutOutlined />} 
              className="todo-logout-btn"
              onClick={handleLogout}
            >
              Đăng xuất
            </Button>
          </div>
        </div>
        <div className="todo-empty-container">
          <Card className="todo-empty-card">
            <Empty 
              description={
                <div>
                  <div className="todo-empty-title">Chưa có todo nào</div>
                  <div className="todo-empty-description">Hãy tạo todo đầu tiên của bạn!</div>
                </div>
              }
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <Button 
                type="primary" 
                className="todo-empty-btn"
                onClick={() => navigate('/add')}
              >
                Thêm todo đầu tiên
              </Button>
            </Empty>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1 className="todo-title">Danh sách Todo của {currentUser?.email} ({userTodos.length})</h1>
        <div className="todo-actions">
          <Button 
            type="primary" 
            className="todo-add-btn"
            onClick={() => navigate('/add')}
          >
            Thêm Todo
          </Button>
          <Button 
            icon={<LogoutOutlined />} 
            className="todo-logout-btn"
            onClick={handleLogout}
          >
            Đăng xuất
          </Button>
        </div>
      </div>
      
      <List
        grid={{ gutter: 16, column: 1 }}
        dataSource={userTodos}
        renderItem={(todo) => (
          <List.Item>
            <Card className="todo-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 className="todo-card-title">{todo.title}</h3>
                <Tag 
                  className={`todo-status-tag ${todo.status === 'done' ? 'todo-status-done' : 'todo-status-pending'}`}
                >
                  {getStatusText(todo.status)}
                </Tag>
              </div>
              
              <p className="todo-content">{todo.content}</p>
              
              <div className="todo-meta">
                <p>Tạo lúc: {new Date(todo.createdAt).toLocaleString('vi-VN')}</p>
                <p>Cập nhật lúc: {new Date(todo.updatedAt).toLocaleString('vi-VN')}</p>
              </div>
              
              <div className="todo-actions-group">
                <Button 
                  icon={<EyeOutlined />} 
                  className="todo-action-btn todo-view-btn"
                  onClick={() => navigate(`/detail/${todo.id}`)}
                >
                  Xem
                </Button>
                <Button 
                  icon={<EditOutlined />} 
                  className="todo-action-btn todo-edit-btn"
                  onClick={() => navigate(`/edit/${todo.id}`)}
                >
                  Sửa
                </Button>
                <Button 
                  icon={todo.status === 'done' ? <CloseOutlined /> : <CheckOutlined />}
                  className={`todo-action-btn ${todo.status === 'done' ? 'todo-uncomplete-btn' : 'todo-complete-btn'}`}
                  onClick={() => handleToggleStatus(todo.id)}
                >
                  {todo.status === 'done' ? 'Chưa hoàn thành' : 'Hoàn thành'}
                </Button>
                <Button 
                  icon={<DeleteOutlined />} 
                  className="todo-action-btn todo-delete-btn"
                  onClick={() => handleDelete(todo.id)}
                >
                  Xóa
                </Button>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default TodoList;
