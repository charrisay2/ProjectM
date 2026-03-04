import { useState, DragEvent } from 'react';
import { Upload, FileText, Trash2, Download, Search, Plus, FileCode, File as FileIcon } from 'lucide-react';
import { mockClasses, mockResources } from '../../mockData';

interface ResourceUploadProps {
  teacherId: string;
}

export default function ResourceUpload({ teacherId }: ResourceUploadProps) {
  const [selectedClass, setSelectedClass] = useState(mockClasses[0].id);
  const [isDragging, setIsDragging] = useState(false);

  const teacherClasses = mockClasses.filter(c => c.teacherId === teacherId);
  const classResources = mockResources.filter(r => r.classId === selectedClass);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    alert('Tải lên tài liệu thành công!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tài liệu học tập</h1>
          <p className="text-slate-500">Quản lý và chia sẻ tài liệu giảng dạy với sinh viên</p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            className="input-field py-2"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            {teacherClasses.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Zone */}
        <div className="lg:col-span-1">
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`card p-8 border-2 border-dashed flex flex-col items-center text-center transition-all ${
              isDragging ? 'border-primary bg-blue-50' : 'border-slate-200'
            }`}
          >
            <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-4">
              <Upload size={32} />
            </div>
            <h3 className="font-bold text-slate-800 mb-2">Tải lên tài liệu mới</h3>
            <p className="text-sm text-slate-500 mb-6">Kéo và thả tệp vào đây hoặc nhấn để chọn tệp từ máy tính</p>
            <input type="file" className="hidden" id="file-upload" />
            <label 
              htmlFor="file-upload"
              className="btn-primary cursor-pointer inline-flex items-center gap-2"
            >
              <Plus size={18} /> Chọn tệp
            </label>
            <p className="text-[10px] text-slate-400 mt-4 uppercase font-bold tracking-widest">Hỗ trợ: PDF, DOCX, PPTX (Max 20MB)</p>
          </div>
        </div>

        {/* Resources List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-slate-800">Tài liệu đã tải lên</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Tìm tài liệu..." className="input-field py-1.5 pl-9 text-sm" />
            </div>
          </div>

          <div className="space-y-3">
            {classResources.map((res) => (
              <div key={res.id} className="card p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    res.type === 'PDF' ? 'bg-red-50 text-red-500' :
                    res.type === 'SLIDE' ? 'bg-amber-50 text-amber-500' :
                    'bg-blue-50 text-blue-500'
                  }`}>
                    {res.type === 'PDF' ? <FileText size={20} /> : 
                     res.type === 'SLIDE' ? <FileCode size={20} /> : 
                     <FileIcon size={20} />}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{res.title}</h4>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                      {res.type} • {res.uploadDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg transition-all">
                    <Download size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            {classResources.length === 0 && (
              <div className="py-12 text-center card bg-slate-50 border-dashed">
                <p className="text-slate-400 font-medium">Chưa có tài liệu nào cho lớp học này</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
