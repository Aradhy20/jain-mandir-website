import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen w-full max-w-full overflow-x-hidden">
      <Header />
      <main className="flex-grow w-full min-w-0 overflow-x-hidden pt-[118px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
