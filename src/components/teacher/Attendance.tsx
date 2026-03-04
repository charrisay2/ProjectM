import { useState } from 'react';
import { CheckSquare, Search, Calendar as CalendarIcon, Save, Check, X, Clock } from 'lucide-react';
import { mockClasses, mockUsers, mockAttendance } from '../../mockData';

interface AttendanceProps {
  teacherId: string;
}

export default function Attendance({ teacherId }: AttendanceProps) {
  const [selectedClass, setSelectedClass] = useState(mockClasses[0].id);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<Record<string, 'Present' | 'Absent' | 'Late'>>({});

  const currentClass = mockClasses.find(c => c.id === selectedClass);
  const classStudents = mockUsers.filter(u => currentClass?.students.includes(u.id));

  const handleStatusChange = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Điểm danh sinh viên</h1>
          <p className="text-slate-500">Ghi nhận chuyên cần cho buổi học hôm nay</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Save size={18} />
          Lưu điểm danh
        </button>
      </div>

      <div className="card p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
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
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase ml-1">Ngày học</label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="date" 
              className="input-field pl-10"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Sinh viên</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {classStudents.map((student) => {
              const status = attendance[student.id] || 'Present';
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
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleStatusChange(student.id, 'Present')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          status === 'Present' ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        <Check size={14} /> Có mặt
                      </button>
                      <button 
                        onClick={() => handleStatusChange(student.id, 'Absent')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          status === 'Absent' ? 'bg-red-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        <X size={14} /> Vắng
                      </button>
                      <button 
                        onClick={() => handleStatusChange(student.id, 'Late')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          status === 'Late' ? 'bg-amber-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        <Clock size={14} /> Muộn
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
