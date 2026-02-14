import { Briefcase } from "lucide-react";
const Navbar = () => {
  return (
    <nav className="border-b border-border bg-card shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Briefcase className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">InternHub</h1>
          </div>
          <div className="flex items-center gap-4">
            <a className="text-foreground cursor-pointer hover:text-primary transition-colors">
              Blogs
            </a>
            <a className="text-foreground cursor-pointer hover:text-primary transition-colors">
               Company
            </a>
            <button className="bg-primary cursor-pointer  text-primary-foreground px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all">
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
