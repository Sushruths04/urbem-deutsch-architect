
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-urbem-blue text-white py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">German Building Research Initiative</h3>
            <p className="text-sm opacity-80">
              Advancing research in building energy modeling and analysis for residential and non-residential buildings in Germany.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/research" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Research
                </Link>
              </li>
              <li>
                <Link to="/methodology" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Methodology
                </Link>
              </li>
              <li>
                <Link to="/publications" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Publications
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <address className="not-italic text-sm opacity-80">
              <p>Email: contact@gbri-research.de</p>
              <p>Phone: +49 123 456 7890</p>
              <p>Address: Musterstraße 123, 10115 Berlin, Germany</p>
            </address>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-white/20 text-center text-sm opacity-70">
          <p>&copy; {currentYear} German Building Research Initiative. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
