
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage
} from "@/components/ui/breadcrumb";
import { capitalizeFirstLetter } from "../utils/helpers";

interface Crumb {
  name: string;
  path: string;
  isActive: boolean;
}

const ScorecardBreadcrumbs = () => {
  const location = useLocation();
  const [crumbs, setCrumbs] = useState<Crumb[]>([]);

  useEffect(() => {
    const pathSegments = location.pathname.split("/").filter(Boolean);
    const breadcrumbs: Crumb[] = [];
    
    let currentPath = "";
    
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      // Skip the initial "scorecards" segment from display (it's always shown as "Scorecards" at the root)
      if (index === 0 && segment === "scorecards") {
        breadcrumbs.push({
          name: "Scorecards",
          path: "/scorecards",
          isActive: pathSegments.length === 1
        });
        return;
      }
      
      // Format the segment name for display
      let name = segment.replace(/-/g, " ");
      name = capitalizeFirstLetter(name);
      
      breadcrumbs.push({
        name,
        path: currentPath,
        isActive: index === pathSegments.length - 1
      });
    });
    
    setCrumbs(breadcrumbs);
  }, [location]);

  return (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        {crumbs.map((crumb, index) => (
          <div key={crumb.path} className="flex items-center">
            {index > 0 && <BreadcrumbSeparator />}
            
            {crumb.isActive ? (
              <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
            ) : (
              <BreadcrumbItem>
                <BreadcrumbLink href={crumb.path}>{crumb.name}</BreadcrumbLink>
              </BreadcrumbItem>
            )}
          </div>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default ScorecardBreadcrumbs;
