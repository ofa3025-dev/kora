/**
 * Project Signature: koraplus
 */
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useData } from '../../context/DataContext';

export const Navbar: React.FC = () => {
  const { categories } = useData();
  return (
    <nav className="bg-white border-b-4 border-slate-900 sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-0 py-0">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-6 py-4 block text-sm font-black transition-all hover:text-red-600 border-b-2 border-transparent ${isActive ? 'text-red-600 border-red-600 bg-slate-50' : 'text-slate-900'}`
              }
            >
              الرئيسية
            </NavLink>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <NavLink 
                to={`/category/${cat.slug}`} 
                className={({ isActive }) => 
                  `px-6 py-4 block text-sm font-black transition-all hover:text-red-600 border-b-2 border-transparent whitespace-nowrap ${isActive ? 'text-red-600 border-red-600 bg-slate-50' : 'text-slate-900'}`
                }
              >
                {cat.name}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink 
              to="/privacy" 
              className={({ isActive }) => 
                `px-6 py-4 block text-sm font-black transition-all hover:text-red-600 border-b-2 border-transparent whitespace-nowrap ${isActive ? 'text-red-600 border-red-600 bg-slate-50' : 'text-slate-900'}`
              }
            >
              سياسة الخصوصية
            </NavLink>
          </li>
          <li className="mr-auto hidden lg:block">
            <span className="bg-red-600 text-white px-2 py-1 text-[10px] rounded font-black uppercase inline-block animate-pulse">مباشر</span>
          </li>
        </ul>
      </div>
    </nav>
  );
};
