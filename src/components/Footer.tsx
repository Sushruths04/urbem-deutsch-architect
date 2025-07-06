
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-green-50 text-sage-700 py-8 border-t border-green-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-800">HUB4LCA Research Project</h3>
            <p className="text-sm opacity-80">
              Heuristic Urban Building Modelling for Life Cycle Assessments - advancing sustainable building research in Germany.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-800">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm opacity-80 hover:opacity-100 hover:text-green-700 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/scorecards" className="text-sm opacity-80 hover:opacity-100 hover:text-green-700 transition-colors">
                  Scorecards
                </Link>
              </li>
              <li>
                <Link to="/research" className="text-sm opacity-80 hover:opacity-100 hover:text-green-700 transition-colors">
                  DB Schema
                </Link>
              </li>
              <li>
                <Link to="/methodology" className="text-sm opacity-80 hover:opacity-100 hover:text-green-700 transition-colors">
                  The Project
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm opacity-80 hover:opacity-100 hover:text-green-700 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-800">Legal</h3>
            <div className="text-sm space-y-2">
              <p className="opacity-80">© {currentYear} E3D RWTH Aachen University</p>
              <p className="opacity-80">
                <a href="#" className="hover:text-green-700 transition-colors underline">
                  Creative Commons CC BY 4.0
                </a>
              </p>
              <p className="opacity-80">
                <a href="#" className="hover:text-green-700 transition-colors underline">
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-green-200 text-center text-sm opacity-70">
          <p>Licensed under Creative Commons CC BY 4.0 International License. All research data openly accessible.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
