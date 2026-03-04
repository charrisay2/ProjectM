import { useState, FormEvent } from 'react';
import { Calendar as CalendarIcon, Plus, Search, Edit2, Trash2, Clock, MapPin, User as UserIcon, X, Check } from 'lucide-react';
import { mockClasses, mockUsers } from '../../mockData';
import { Class } from '../../types';

export default function ScheduleManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [classes, setClasses] = useState<Class[]>(mockClasses);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form state
  const [newClass, setNewClass] = useState<Partial<Class>>({
    name: '',
    code: '',
    teacherId: '',
    room: '',
    schedule: '',
    students: []
  });

  const teachers = mockUsers.filter(u => u.role === 'TEACHER');

  const filteredClasses = classes.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa lịch học này?')) {
      setClasses(classes.filter(c => c.id !== id));
    }
  };

  const handleAddClass = (e: FormEvent) => {
    e.preventDefault();
    const classToAdd: Class = {
      id: `class-${Date.now()}`,
      name: newClass.name || '',
      code: newClass.code || '',
      teacherId: newClass.teacherId || teachers[0]?.id || '',
      room: newClass.room || '',
      schedule: newClass.schedule || '',
      students: [] // Default empty student list
    };

    setClasses([...classes, classToAdd]);
    setIsAddModalOpen(false);
    setNewClass({
      name: '',
      code: '',
      teacherId: '',
      room: '',
      schedule: '',
      students: []
    });
    alert('Thêm lịch học thành công!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý lịch học</h1>
          <p className="text-slate-500">Thiết lập và điều chỉnh thời khóa biểu cho các lớp học</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          Thêm lịch học mới
        </button>
      </div>

      {/* Add Schedule Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800">Thêm lịch học mới</h2>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddClass} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Tên môn học</label>
                <input 
                  required
                  type="text" 
                  className="input-field"
                  placeholder="Ví dụ: Lập trình Web"
                  value={newClass.name}
                  onChange={(e) => setNewClass({...newClass, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Mã lớp / Mã môn</label>
                  <input 
                    required
                    type="text" 
                    className="input-field"
                    placeholder="IT001"
                    value={newClass.code}
                    onChange={(e) => setNewClass({...newClass, code: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Phòng học</label>
                  <input 
                    required
                    type="text" 
                    className="input-field"
                    placeholder="P.A201"
                    value={newClass.room}
                    onChange={(e) => setNewClass({...newClass, room: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Giảng viên phụ trách</label>
                <select 
                  required
                  className="input-field"
                  value={newClass.teacherId}
                  onChange={(e) => setNewClass({...newClass, teacherId: e.target.value})}
                >
                  <option value="">-- Chọn giảng viên --</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.name} ({t.teacherId})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Thời gian học</label>
                <input 
                  required
                  type="text" 
                  className="input-field"
                  placeholder="Thứ Hai (07:00 - 09:30)"
                  value={newClass.schedule}
                  onChange={(e) => setNewClass({...newClass, schedule: e.target.value})}
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-medium transition-colors"
                >
                  Hủy bỏ
                </button>
                <button 
                  type="submit"
                  className="btn-primary flex items-center gap-2"
                >
                  <Check size={18} />
                  Lưu lịch học
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm theo tên môn hoặc mã lớp..." 
            className="input-field pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredClasses.map((c) => {
          const teacher = mockUsers.find(u => u.id === c.teacherId);
          return (
            <div key={c.id} className="card p-6 hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center">
                    <CalendarIcon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 group-hover:text-primary transition-colors">{c.name}</h3>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{c.code}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg transition-all">
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => handleDelete(c.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock size={16} className="text-primary" />
                    <span>{c.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin size={16} className="text-primary" />
                    <span>{c.room}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <UserIcon size={16} className="text-primary" />
                    <span>GV: {teacher?.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <CalendarIcon size={16} className="text-primary" />
                    <span>{c.students.length} Sinh viên</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredClasses.length === 0 && (
        <div className="py-12 text-center card bg-slate-50 border-dashed">
          <p className="text-slate-400 font-medium">Không tìm thấy lịch học nào</p>
        </div>
      )}
    </div>
  );
}
