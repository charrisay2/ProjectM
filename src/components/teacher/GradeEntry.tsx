import { useState } from 'react';
import { FileText, Save, Search, Filter, AlertCircle } from 'lucide-react';
import { mockClasses, mockUsers, mockGrades } from '../../mockData';

interface GradeEntryProps {
  teacherId: string;
}

export default function GradeEntry({ teacherId }: GradeEntryProps) {
  const [selectedClass, setSelectedClass] = useState(mockClasses[0].id);
  const [grades, setGrades] = useState<Record<string, { midterm: number, final: number }>>({});

  const currentClass = mockClasses.find(c => c.id === selectedClass);
  const classStudents = mockUsers.filter(u => currentClass?.students.includes(u.id));

  const handleGradeChange = (studentId: string, type: 'midterm' | 'final', value: string) => {
    const numValue = parseFloat(value) || 0;
    setGrades(prev => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || { midterm: 0, final: 0 }),
        [type]: numValue
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Nhập điểm sinh viên</h1>
          <p className="text-slate-500">Quản lý điểm quá trình và điểm thi kết thúc môn</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Save size={18} />
          Lưu bảng điểm
        </button>
      </div>

      <div className="card p-4 flex flex-col md:flex-row gap-4">
        <div className="flex-1 space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase ml-1">Chọn lớp học</label>
          <select 
            className="input-field"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            {mockClasses.filter(c => c.teacherId === teacherId).map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
            ))}
          </select>
        </div>
        <div className="flex-1 space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase ml-1">Học kỳ</label>
          <select className="input-field">
            <option>Học kỳ 1 - 2024</option>
            <option>Học kỳ 2 - 2024</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Sinh viên</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Điểm quá trình (40%)</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Điểm thi (60%)</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Tổng kết</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {classStudents.map((student) => {
              const studentGrade = grades[student.id] || { midterm: 0, final: 0 };
              const total = (studentGrade.midterm * 0.4 + studentGrade.final * 0.6).toFixed(1);
              return (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={student.avatar} alt="" className="w-8 h-8 rounded-full border border-slate-200" />
                      <div>
                        <p className="font-bold text-slate-800">{student.name}</p>
                        <p className="text-xs text-slate-400">{student.studentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <input 
                      type="number" 
                      min="0" 
                      max="10" 
                      step="0.1"
                      className="w-20 px-2 py-1 border border-slate-200 rounded text-center font-bold text-slate-700 outline-none focus:border-primary"
                      value={studentGrade.midterm}
                      onChange={(e) => handleGradeChange(student.id, 'midterm', e.target.value)}
                    />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <input 
                      type="number" 
                      min="0" 
                      max="10" 
                      step="0.1"
                      className="w-20 px-2 py-1 border border-slate-200 rounded text-center font-bold text-slate-700 outline-none focus:border-primary"
                      value={studentGrade.final}
                      onChange={(e) => handleGradeChange(student.id, 'final', e.target.value)}
                    />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-bold text-lg ${parseFloat(total) >= 5.0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {total}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-4 rounded-xl border border-amber-100">
        <AlertCircle size={20} />
        <p className="text-sm font-medium">Lưu ý: Điểm sau khi lưu sẽ không thể tự ý chỉnh sửa. Vui lòng kiểm tra kỹ trước khi xác nhận.</p>
      </div>
    </div>
  );
}
