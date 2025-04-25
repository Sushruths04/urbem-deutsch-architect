
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <span className="text-urbem-blue font-bold text-xl">GBRI</span>
            </Link>
          </div>
          
          {/* Desktop navigation */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-urbem-gray hover:text-urbem-blue px-3 py-2 text-sm font-medium transition-colors duration-200">
              Home
            </Link>
            <Link to="/research" className="text-urbem-gray hover:text-urbem-blue px-3 py-2 text-sm font-medium transition-colors duration-200">
              Research
            </Link>
            <Link to="/methodology" className="text-urbem-gray hover:text-urbem-blue px-3 py-2 text-sm font-medium transition-colors duration-200">
              Methodology
            </Link>
            <Link to="/publications" className="text-urbem-gray hover:text-urbem-blue px-3 py-2 text-sm font-medium transition-colors duration-200">
              Publications
            </Link>
            <Link to="/scorecards" className="text-urbem-gray hover:text-urbem-blue px-3 py-2 text-sm font-medium transition-colors duration-200">
              Scorecards
            </Link>
            <Link to="/contact" className="text-urbem-gray hover:text-urbem-blue px-3 py-2 text-sm font-medium transition-colors duration-200">
              Contact
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button 
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link 
              to="/" 
              className="block px-3 py-2 text-urbem-gray hover:bg-urbem-light-gray hover:text-urbem-blue text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/research" 
              className="block px-3 py-2 text-urbem-gray hover:bg-urbem-light-gray hover:text-urbem-blue text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Research
            </Link>
            <Link 
              to="/methodology" 
              className="block px-3 py-2 text-urbem-gray hover:bg-urbem-light-gray hover:text-urbem-blue text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Methodology
            </Link>
            <Link 
              to="/publications" 
              className="block px-3 py-2 text-urbem-gray hover:bg-urbem-light-gray hover:text-urbem-blue text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Publications
            </Link>
            <Link 
              to="/scorecards" 
              className="block px-3 py-2 text-urbem-gray hover:bg-urbem-light-gray hover:text-urbem-blue text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Scorecards
            </Link>
            <Link 
              to="/contact" 
              className="block px-3 py-2 text-urbem-gray hover:bg-urbem-light-gray hover:text-urbem-blue text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
