const AppShell = ({ children }) => {
  return (
    <div className="arch-grid-bg min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans transition-colors duration-200">
      {children}
    </div>
  );
};

export default AppShell;
