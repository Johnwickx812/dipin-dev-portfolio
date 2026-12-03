import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-pitch-void text-chalk relative">
      <Navbar />
      <main>{children}</main>
    </div>
  );
};

export default Layout;
