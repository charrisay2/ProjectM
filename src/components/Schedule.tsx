import { Calendar as CalendarIcon, Clock, MapPin, User as UserIcon } from 'lucide-react';
import { mockClasses, mockUsers } from '../mockData';

export default function Schedule() {
  const days = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  
  // For demo, we'll just show all classes in a simple list or grid
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Thời khóa biểu</h1>
          <p className="text-slate-500">Lịch học chi tiết trong tuần của bạn</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-primary flex items-center gap-2">
            <CalendarIcon size={18} />
            Học kỳ 1 - 2024
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-6 gap-4">
        {days.map((day) => {
          const dayClasses = mockClasses.filter(c => c.schedule.includes(day));
          return (
            <div key={day} className="space-y-4">
              <div className="bg-primary text-white p-3 rounded-xl text-center shadow-sm">
                <p className="font-bold">{day}</p>
              </div>
              
              <div className="space-y-3">
                {dayClasses.length > 0 ? (
                  dayClasses.map((item) => {
                    const teacher = mockUsers.find(u => u.id === item.teacherId);
                    return (
                      <div key={item.id} className="card p-4 hover:border-primary/30 transition-all cursor-pointer group">
                        <h3 className="text-sm font-bold text-slate-800 mb-3 group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-[11px] text-slate-500">
                            <Clock size={12} className="text-primary" />
                            <span className="font-medium">{item.schedule.split('(')[1].replace(')', '')}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500">
                            <MapPin size={12} className="text-primary" />
                            <span className="font-medium">{item.room}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500">
                            <UserIcon size={12} className="text-primary" />
                            <span className="font-medium">{teacher?.name}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="h-24 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Trống</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
