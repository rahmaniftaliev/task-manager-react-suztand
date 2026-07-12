import type { ReactNode } from "react";
import NavBar from "./NavBAr";

interface LayoutProps {
  sidebar: ReactNode;
  children: ReactNode;
}

const Layout = ({ sidebar, children }: LayoutProps) => {
  return (
    <div className="flex min-h-svh flex-col text-left">
      <NavBar />
      <div className="flex flex-1 flex-col sm:flex-row">
        {sidebar}
        <main className="flex-1 px-6 py-6">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
