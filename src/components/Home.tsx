import { Calendar, GraduationCap, Wallet, Bell, ArrowRight, Clock, MapPin, Users, BookOpen } from 'lucide-react';
import { User } from '../types';
import { mockAnnouncements, mockClasses, mockUsers } from '../mockData';

interface HomeProps {
  user: User;
}

export default function Home({ user }: HomeProps) {
  const today = new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  
  const renderAdminDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{mockUsers.filter(u => u.role === 'STUDENT').length}</p>
            <p className="text-xs text-slate-500 font-medium">Tổng số sinh viên</p>
          </div>
        </div>
        <div className="card p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{mockUsers.filter(u => u.role === 'TEACHER').length}</p>
            <p className="text-xs text-slate-500 font-medium">Tổng số giảng viên</p>
          </div>
        </div>
        <div className="card p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{mockClasses.length}</p>
            <p className="text-xs text-slate-500 font-medium">Lớp học đang hoạt động</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="card p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Hoạt động gần đây</h2>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <p className="text-sm text-slate-600">Người dùng <span className="font-bold">SV202400{i}</span> vừa đăng nhập hệ thống.</p>
                <span className="text-[10px] text-slate-400 ml-auto">5 phút trước</span>
              </div>
            ))}
          </div>
        </section>
        <section className="card p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Thông báo hệ thống</h2>
          <div className="space-y-4">
            {mockAnnouncements.map(ann => (
              <div key={ann.id} className="p-3 border-l-4 border-primary bg-slate-50 rounded-r-lg">
                <p className="text-sm font-bold text-slate-800">{ann.title}</p>
                <p className="text-xs text-slate-500 mt-1">{ann.date}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );

  const renderTeacherDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card p-6">
          <p className="text-xs text-slate-400 font-bold uppercase mb-1">Lớp học học kỳ này</p>
          <p className="text-3xl font-bold text-slate-800">{mockClasses.filter(c => c.teacherId === user.id).length}</p>
        </div>
        <div className="card p-6">
          <p className="text-xs text-slate-400 font-bold uppercase mb-1">Tổng số sinh viên</p>
          <p className="text-3xl font-bold text-slate-800">45</p>
        </div>
        <div className="card p-6">
          <p className="text-xs text-slate-400 font-bold uppercase mb-1">Giờ giảng dạy/tuần</p>
          <p className="text-3xl font-bold text-slate-800">12</p>
        </div>
      </div>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Calendar size={20} className="text-primary" />
          Lịch dạy hôm nay
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockClasses.filter(c => c.teacherId === user.id).map(c => (
            <div key={c.id} className="card p-5 hover:border-primary/30 transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <span className="bg-blue-50 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase">{c.code}</span>
                <Clock size={16} className="text-slate-300 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">{c.name}</h3>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  <span>{c.schedule.split('(')[1].replace(')', '')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  <span>{c.room}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderStudentDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Calendar size={20} className="text-primary" />
                Lịch học hôm nay
              </h2>
              <button className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
                Xem tất cả <ArrowRight size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockClasses.filter(c => c.students.includes(user.id)).map(c => (
                <div key={c.id} className="card p-5 hover:border-primary/30 transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-blue-50 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase">{c.code}</span>
                    <Clock size={16} className="text-slate-300 group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">{c.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{c.schedule.split('(')[1].replace(')', '')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{c.room}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-3">
                <GraduationCap size={24} />
              </div>
              <p className="text-2xl font-bold text-slate-800">{user.gpa || 0}</p>
              <p className="text-xs text-slate-500 font-medium">GPA Hiện tại</p>
            </div>
            <div className="card p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-3">
                <Calendar size={24} />
              </div>
              <p className="text-2xl font-bold text-slate-800">95%</p>
              <p className="text-xs text-slate-500 font-medium">Chuyên cần</p>
            </div>
            <div className="card p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-3">
                <Wallet size={24} />
              </div>
              <p className="text-2xl font-bold text-slate-800">0</p>
              <p className="text-xs text-slate-500 font-medium">Học phí nợ</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Bell size={20} className="text-primary" />
              Thông báo
            </h2>
            <div className="space-y-4">
              {mockAnnouncements.map(ann => (
                <div key={ann.id} className="card p-4 hover:bg-slate-50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase bg-blue-100 text-blue-700">{ann.category}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{ann.date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 mb-1 line-clamp-1">{ann.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{ann.content}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Chào mừng trở lại, {user.name}!</h1>
          <p className="text-slate-500 font-medium">{today}</p>
        </div>
      </div>

      {user.role === 'ADMIN' && renderAdminDashboard()}
      {user.role === 'TEACHER' && renderTeacherDashboard()}
      {user.role === 'STUDENT' && renderStudentDashboard()}
    </div>
  );
}
