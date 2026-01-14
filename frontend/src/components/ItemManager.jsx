import React, { useState, useEffect } from 'react';
import { itemsAPI } from '../services/api';
import '../styles/ItemManager.css';

const ItemManager = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'active'
  });

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await itemsAPI.getAll();
      setItems(response.data);
    } catch (err) {
      setError('항목을 불러오는데 실패했습니다.');
      console.error('항목 로드 실패:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null);

      if (editingItem) {
        await itemsAPI.update(editingItem.id, formData);
      } else {
        await itemsAPI.create(formData);
      }

      await loadItems();
      resetForm();
    } catch (err) {
      setError(editingItem ? '항목 수정에 실패했습니다.' : '항목 생성에 실패했습니다.');
      console.error('항목 저장 실패:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description || '',
      status: item.status
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('이 항목을 삭제하시겠습니까?')) return;

    try {
      setLoading(true);
      setError(null);
      await itemsAPI.delete(id);
      await loadItems();
    } catch (err) {
      setError('항목 삭제에 실패했습니다.');
      console.error('항목 삭제 실패:', err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', status: 'active' });
    setEditingItem(null);
    setShowForm(false);
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: { text: '활성', color: '#10b981' },
      inactive: { text: '비활성', color: '#ef4444' },
      archived: { text: '보관됨', color: '#6b7280' }
    };
    const badge = badges[status] || badges.active;
    return (
      <span 
        className="status-badge" 
        style={{ backgroundColor: badge.color }}
      >
        {badge.text}
      </span>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="item-manager">
      <div className="item-manager-header">
        <h2>📋 항목 관리</h2>
        <button 
          className="add-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '취소' : '+ 새 항목 추가'}
        </button>
      </div>

      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}

      {showForm && (
        <form className="item-form" onSubmit={handleSubmit}>
          <h3>{editingItem ? '항목 수정' : '새 항목 생성'}</h3>
          
          <div className="form-group">
            <label htmlFor="name">이름 *</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              placeholder="항목 이름을 입력하세요"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">설명</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="항목 설명을 입력하세요"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">상태 *</label>
            <select
              id="status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="active">활성</option>
              <option value="inactive">비활성</option>
              <option value="archived">보관됨</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? '처리 중...' : (editingItem ? '수정' : '생성')}
            </button>
            <button type="button" className="cancel-btn" onClick={resetForm}>
              취소
            </button>
          </div>
        </form>
      )}

      <div className="items-list">
        {loading && items.length === 0 && (
          <div className="loading">
            <div className="spinner"></div>
            <p>항목을 불러오는 중...</p>
          </div>
        )}

        {!loading && items.length === 0 && (
          <div className="empty-state">
            <p>📭 아직 항목이 없습니다.</p>
            <p>새 항목을 추가해보세요!</p>
          </div>
        )}

        {items.map((item) => (
          <div key={item.id} className="item-card">
            <div className="item-header">
              <h3>{item.name}</h3>
              {getStatusBadge(item.status)}
            </div>
            
            {item.description && (
              <p className="item-description">{item.description}</p>
            )}
            
            <div className="item-meta">
              <span>생성: {formatDate(item.created_at)}</span>
              {item.updated_at !== item.created_at && (
                <span>수정: {formatDate(item.updated_at)}</span>
              )}
            </div>

            <div className="item-actions">
              <button 
                className="edit-btn"
                onClick={() => handleEdit(item)}
              >
                ✏️ 수정
              </button>
              <button 
                className="delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                🗑️ 삭제
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemManager;
