
// Building type images
export const buildingTypeImages = {
  residential: "/lovable-uploads/Residential building.png",
  "non-residential": "/lovable-uploads/Non-residential building.png",
};

// Building subtype images
export const buildingSubtypeImages = {
  "single-family": "/lovable-uploads/SFH_1995-2001_massive_monolithic_detached_sth.png",
  "multi-family": "/lovable-uploads/MFH_1979-1983_terraced.png",
  "apartment-blocks": "/lovable-uploads/AB_1995-2001.png",
  office: "/lovable-uploads/Non-residential building.png",
  commercial: "/lovable-uploads/Non-residential building.png",
  industrial: "/lovable-uploads/Non-residential building.png",
};

// Region images 
export const regionImages = {
  north: "/lovable-uploads/geographical_north.png",
  south: "/lovable-uploads/geographical_south.png",
  east: "/lovable-uploads/geographical_east.png",
};

// Settlement type images
export const settlementImages = {
  rural: "/lovable-uploads/Rural.png",
  urban: "/lovable-uploads/Urban.png",
};

// Growth type images
export const growthImages = {
  growing: "/lovable-uploads/Growing municipality.png",
  stagnant: "/lovable-uploads/Stagnent municipality.png",
};

// PDF file mappings by type and year
export const buildingPdfFiles = {
  "single-family": {
    "-1918": {
      detached: "traditional",
      "semi-detached": "traditional",
      terraced: "traditional"
    },
    "1919-1948": {
      detached: "traditional",
      "semi-detached": "modern",
      terraced: "modern"
    },
    "1949-1957": {
      detached: "modern"
    }
  },
  "multi-family": {
    "-1918": {
      detached: "traditional",
      "semi-detached": "traditional",
      terraced: "traditional"
    },
    "1919-1948": {
      detached: "traditional",
      "semi-detached": "modern",
      terraced: "modern"
    },
    "1949-1957": {
      detached: "modern"
    }
  }
};

// PDF naming convention helpers
export const getPdfFileName = (params: {
  type: string;
  subtype: string;
  region: string;
  settlement?: string;
  growth?: string;
  year?: string;
  adjacency?: string;
}) => {
  const { type, subtype, region, settlement, growth, year, adjacency } = params;
  
  // For apartment blocks, simpler path
  if (subtype === "apartment-blocks") {
    return `AB_${region}_1969-1978.pdf`;
  }
  
  // For single/multi-family houses
  if (subtype === "single-family") {
    return `SFH_${region}_${year || "1969-1978"}_${growth}_${settlement}.pdf`;
  }
  
  if (subtype === "multi-family") {
    return `MFH_${region}_${year || "2002-2009"}_${growth}_${settlement}.pdf`;
  }
  
  return "";
};
