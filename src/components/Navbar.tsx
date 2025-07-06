
import { useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-green-100 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo section */}
          <div className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/b14a131f-42e3-4ba5-b0e2-7b99b64c30a5.png" 
              alt="Project Logo" 
              className="h-12 w-12 object-cover rounded-lg shadow-sm"
            />
            <Link to="/" className="flex items-center">
              <span className="text-green-700 font-bold text-2xl">HUB4LCA</span>
            </Link>
          </div>
          
          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-3">
            <Link 
              to="/scorecards" 
              className="px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-sm font-medium transition-colors duration-200"
            >
              Scorecards
            </Link>
            <Link 
              to="/research" 
              className="px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-sm font-medium transition-colors duration-200"
            >
              DB Schema
            </Link>
            <Link 
              to="/methodology" 
              className="px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-sm font-medium transition-colors duration-200"
            >
              The Project
            </Link>
            <Link 
              to="/publications" 
              className="px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-sm font-medium transition-colors duration-200"
            >
              The Institute
            </Link>
            <Link 
              to="/contact" 
              className="px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-sm font-medium transition-colors duration-200"
            >
              Contact
            </Link>
            <button className="px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-sm font-medium transition-colors duration-200">
              Privacy Policy
            </button>
            
            {/* Language selector */}
            <div className="flex items-center space-x-1 px-3 py-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer">
              <span className="text-lg">🇺🇸</span>
              <span>English</span>
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button 
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              className="text-green-700"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-green-100">
          <div className="px-2 pt-2 pb-3 space-y-2">
            <Link 
              to="/scorecards" 
              className="block px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Scorecards
            </Link>
            <Link 
              to="/research" 
              className="block px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              DB Schema
            </Link>
            <Link 
              to="/methodology" 
              className="block px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              The Project
            </Link>
            <Link 
              to="/publications" 
              className="block px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              The Institute
            </Link>
            <Link 
              to="/contact" 
              className="block px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <button className="block w-full text-left px-4 py-2 bg-sage-100 hover:bg-sage-200 text-sage-700 rounded-full text-base font-medium">
              Privacy Policy
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
