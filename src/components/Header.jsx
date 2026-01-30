import React from 'react';

export default function Header({ currentPage, navigateTo }) {
  return (
    <header className="bg-gradient-to-r from-green-800 to-green-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center font-bold text-green-900">
              أ ر
            </div>
            <div>
              <h1 className="text-2xl font-bold">عشيرة أبو ريشة</h1>
              <p className="text-xs text-yellow-200">التميمي - بني تميم</p>
            </div>
          </div>
          
          <nav className="hidden md:flex gap-6">
            <button 
              onClick={() => navigateTo('home')}
              className={`px-3 py-2 rounded transition ${currentPage === 'home' ? 'bg-yellow-500 text-green-900' : 'hover:bg-green-700'}`}
            >
              الرئيسية
            </button>
            <button 
              onClick={() => navigateTo('about')}
              className={`px-3 py-2 rounded transition ${currentPage === 'about' ? 'bg-yellow-500 text-green-900' : 'hover:bg-green-700'}`}
            >
              عن العشيرة
            </button>
            <button 
              onClick={() => navigateTo('values')}
              className={`px-3 py-2 rounded transition ${currentPage === 'values' ? 'bg-yellow-500 text-green-900' : 'hover:bg-green-700'}`}
            >
              القيم
            </button>
            <button 
              onClick={() => navigateTo('social-role')}
              className={`px-3 py-2 rounded transition ${currentPage === 'social-role' ? 'bg-yellow-500 text-green-900' : 'hover:bg-green-700'}`}
            >
              الدور الاجتماعي
            </button>
            <button 
              onClick={() => navigateTo('leadership')}
              className={`px-3 py-2 rounded transition ${currentPage === 'leadership' ? 'bg-yellow-500 text-green-900' : 'hover:bg-green-700'}`}
            >
              القيادة
            </button>
            <button 
              onClick={() => navigateTo('gallery')}
              className={`px-3 py-2 rounded transition ${currentPage === 'gallery' ? 'bg-yellow-500 text-green-900' : 'hover:bg-green-700'}`}
            >
              الصور
            </button>
            <button 
              onClick={() => navigateTo('contact')}
              className={`px-3 py-2 rounded transition ${currentPage === 'contact' ? 'bg-yellow-500 text-green-900' : 'hover:bg-green-700'}`}
            >
              التواصل
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
