import React from 'react';

const AuthLayout = ({ children }) => {
  return (
    <div className="relative flex min-h-screen w-screen items-center justify-center overflow-hidden bg-[#040508] px-4 py-12 sm:px-6 lg:px-8">
      {/* Decorative backdrop blobs */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-cyber-purple/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyber-blue/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-[40%] left-[60%] h-[300px] w-[300px] rounded-full bg-cyber-cyan/5 blur-[100px] pointer-events-none" />
      
      {/* Main glass panel structure */}
      <div className="relative z-10 w-full max-w-md">
        <div className="glass rounded-3xl p-8 sm:p-10 shadow-2xl glow-purple">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
