# Website Structure Mapping

This document provides a detailed mapping of the website's components, showing which files control specific parts of the user interface. Use this as a reference when you need to make changes to particular sections of the website.

## Table of Contents
- [Home Page](#home-page)
- [Navigation](#navigation)
- [Research Page](#research-page)
- [Methodology Page](#methodology-page)
- [Publications Page](#publications-page)
- [Scorecards Page](#scorecards-page)
- [Contact Page](#contact-page)
- [Common Components](#common-components)
- [Routing](#routing)
- [Assets and Images](#assets-and-images)

## Home Page

The home page is composed of several components that are assembled in `src/pages/Index.tsx`:

| Section | File Path | Description |
|---------|-----------|-------------|
| Overall Layout | `src/pages/Index.tsx` | Main container for all homepage components |
| Navigation Bar | `src/components/Navbar.tsx` | Top navigation menu |
| Hero Section | `src/components/HeroSection.tsx` | Large banner at the top with main heading and image |
| About Section | `src/pages/Index.tsx` | "About the Initiative" text (directly in Index.tsx) |
| Research Summary | `src/components/ResearchSummary.tsx` | "Our Research Focus" section with three cards |
| Methodology Overview | `src/components/MethodologyOverview.tsx` | Research methodology steps |
| Call to Action | `src/components/CallToAction.tsx` | "Interested in Our Research?" section with buttons |
| Logo & Project Info | `src/pages/Index.tsx` | E3D RWTH Aachen University Logo and HUB4LCA information |
| Footer | `src/components/Footer.tsx` | Bottom footer with links and contact info |

### Home Page Specifics

#### About Section (in Index.tsx)
```jsx
<div className="py-10 md:py-16 container mx-auto px-4 md:px-6">
  <div className="max-w-3xl mx-auto text-center">
    <h2 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-6">About the Initiative</h2>
    <p className="text-urbem-gray mb-6">
      The German Building Research Initiative (GBRI) is dedicated to advancing our understanding of energy consumption, efficiency, and sustainability in German building stock. Our research spans residential homes, commercial spaces, and historical structures across diverse regions of Germany.
    </p>
    <p className="text-urbem-gray">
      Through rigorous data collection, modeling, and analysis, we aim to provide valuable insights that can inform policy decisions, architectural innovations, and retrofit strategies to create a more sustainable built environment for Germany's future.
    </p>
  </div>
</div>
```

#### Research Summary Cards (in ResearchSummary.tsx)
The research focus cards are defined in an array at the top of `src/components/ResearchSummary.tsx`:
```jsx
const researchAreas = [
  {
    title: "Residential Building Analysis",
    description: "Research on energy consumption patterns, thermal performance, and sustainability metrics in German residential buildings.",
    link: "/research#residential",
    image: "/lovable-uploads/67cc93ce-0ba9-4c84-aff1-7cd08726a9b5.png",
    imageAlt: "German residential building with solar panels"
  },
  {
    title: "Commercial Building Efficiency",
    description: "Studies on energy optimization, operational costs, and environmental impact of commercial buildings across Germany.",
    link: "/research#commercial",
    image: "/lovable-uploads/c6986aec-fdd3-4281-831c-f683eb7a8a8c.png",
    imageAlt: "Energy-efficient German home with solar technology"
  },
  {
    title: "Historical Building Adaptation",
    description: "Examination of energy modernization strategies for Germany's historical buildings while preserving architectural integrity.",
    link: "/research#historical"
  }
];
```

#### Logo & Project Info (in Index.tsx)
```jsx
<div className="bg-gray-50 py-12 border-t">
  <div className="container mx-auto px-4 md:px-6">
    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
      <img src="/lovable-uploads/e7b2bbf2-0ad4-4dcc-960c-c30c52731286.png" 
           alt="E3D RWTH Aachen University Logo" 
           className="h-20 md:h-24" />
      <div className="text-center md:text-left">
        <h1 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-3">HUB4LCA</h1>
        <p className="text-lg text-urbem-gray mb-2">Heuristic Urban Building Modelling for Life Cycle Assessments project</p>
        <p className="text-sm text-urbem-gray">Foundation Number: [Please provide foundation number]</p>
      </div>
    </div>
  </div>
</div>
```

## Navigation

| Element | File Path | Description |
|---------|-----------|-------------|
| Main Navigation | `src/components/Navbar.tsx` | Desktop and mobile navigation menus |
| Footer Navigation | `src/components/Footer.tsx` | Quick links in the footer |
| Routing Configuration | `src/App.tsx` | React Router configuration |

### Navbar Details (in Navbar.tsx)
The navigation links are defined directly in the JSX within `src/components/Navbar.tsx`. To edit the navigation links, modify both the desktop and mobile navigation sections:

```jsx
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
```

## Research Page

| Section | File Path | Description |
|---------|-----------|-------------|
| Overall Layout | `src/pages/Research.tsx` | Main container for research page |
| Residential Building Section | `src/pages/Research.tsx` | Section with ID "residential" |
| Commercial Building Section | `src/pages/Research.tsx` | Section with ID "commercial" |
| Historical Building Section | `src/pages/Research.tsx` | Section with ID "historical" |

### Research Page Sections
Each research section is directly defined in the Research.tsx file. To edit a specific section:

1. Find the appropriate section by its ID:
```jsx
<section id="residential" className="mb-16">
  <h2 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-6">Residential Building Analysis</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    <div>
      <p className="text-urbem-gray mb-4">
        Our residential building research focuses on analyzing energy consumption patterns, thermal performance, and sustainability metrics across Germany's diverse housing stock. From single-family homes to multi-unit apartment buildings, we examine how architectural design, construction materials, and regional factors influence energy efficiency.
      </p>
      <p className="text-urbem-gray mb-4">
        Key research questions include:
      </p>
      <ul className="list-disc pl-6 text-urbem-gray mb-4">
        <li>How do different construction periods impact energy performance in German homes?</li>
        <li>What are the most effective retrofit strategies for improving energy efficiency in existing residential buildings?</li>
        <li>How do occupant behaviors influence actual energy consumption in residential settings?</li>
      </ul>
      <p className="text-urbem-gray">
        This research area will be expanded with detailed German residential building data and analysis in the next phase of our project.
      </p>
    </div>
    <div className="space-y-6">
      <div className="bg-urbem-light-gray p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-urbem-blue mb-4">Research Highlights</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-urbem-blue">Building Typology Classification</h4>
            <p className="text-sm text-urbem-gray">Classification system for German residential buildings based on architectural characteristics and energy performance.</p>
          </div>
          <div>
            <h4 className="font-medium text-urbem-blue">Regional Energy Consumption Patterns</h4>
            <p className="text-sm text-urbem-gray">Analysis of how geographic location and climate zones affect residential energy usage across Germany.</p>
          </div>
          <div>
            <h4 className="font-medium text-urbem-blue">Retrofit Impact Assessment</h4>
            <p className="text-sm text-urbem-gray">Evaluation of energy savings achieved through various renovation measures in different building types.</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="overflow-hidden rounded-lg border border-gray-200">
          <div className="w-full">
            <AspectRatio ratio={4/3}>
              <img 
                src="/lovable-uploads/67cc93ce-0ba9-4c84-aff1-7cd08726a9b5.png" 
                alt="German residential building with solar panels" 
                className="object-cover w-full h-full"
              />
            </AspectRatio>
          </div>
          <div className="p-3 bg-white">
            <p className="text-sm text-urbem-gray">Modern German residential building with roof-mounted solar thermal collectors</p>
          </div>
        </div>
        
        <div className="overflow-hidden rounded-lg border border-gray-200">
          <div className="w-full">
            <AspectRatio ratio={4/3}>
              <img 
                src="/lovable-uploads/c6986aec-fdd3-4281-831c-f683eb7a8a8c.png" 
                alt="Energy-efficient German home with solar technology" 
                className="object-cover w-full h-full"
              />
            </AspectRatio>
          </div>
          <div className="p-3 bg-white">
            <p className="text-sm text-urbem-gray">Single-family energy-efficient home with integrated solar collection system</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

2. Edit the content within that section. Images are located within the grid structure in each section.

## Methodology Page

| Section | File Path | Description |
|---------|-----------|-------------|
| Overall Layout | `src/pages/Methodology.tsx` | Main container for methodology page |
| Research Framework | `src/pages/Methodology.tsx` | First section explaining framework approach |
| Data Collection | `src/pages/Methodology.tsx` | Section explaining data collection processes |
| Parametric Analysis | `src/pages/Methodology.tsx` | Section explaining parametric analysis approach |
| Performance Simulation | `src/pages/Methodology.tsx` | Section explaining simulation techniques |
| Validation & Calibration | `src/pages/Methodology.tsx` | Section explaining validation methods |

### Methodology Steps Overview
The methodology overview component on the home page is defined in `src/components/MethodologyOverview.tsx`:
```jsx
const methodologySteps = [
  {
    title: "Data Collection",
    description: "Comprehensive gathering of building data, energy consumption metrics, architectural specifications, and environmental conditions."
  },
  {
    title: "Parametric Analysis",
    description: "Detailed modeling of building components and systems to identify key variables affecting energy performance."
  },
  {
    title: "Performance Simulation",
    description: "Advanced computational simulation of energy flows, thermal dynamics, and operational efficiency throughout annual cycles."
  },
  {
    title: "Validation & Calibration",
    description: "Rigorous comparison of model predictions with measured data to ensure research accuracy and reliability."
  }
];
```

## Publications Page

| Section | File Path | Description |
|---------|-----------|-------------|
| Overall Layout | `src/pages/Publications.tsx` | Main container for publications page |
| Publications List | `src/pages/Publications.tsx` | Array of publication objects |

### Publication Entries
The publications are defined in an array at the top of the file:
```jsx
const publications = [
  {
    title: "Energy Performance Analysis of Residential Buildings in Bavaria: A Case Study",
    authors: "Schmidt, M., Mueller, H., & Weber, K.",
    year: "2023",
    journal: "Journal of Building Physics",
    abstract: "This study examines the energy performance of single-family homes constructed between 1950-2000 in Bavaria, analyzing the impact of regional construction practices on thermal efficiency and energy consumption patterns."
  },
  {
    title: "Comparative Assessment of Energy Retrofit Strategies for German Commercial Buildings",
    authors: "Fischer, A., Klein, P., & Bauer, S.",
    year: "2022",
    journal: "Energy and Buildings",
    abstract: "A comprehensive analysis of retrofit strategies for commercial buildings in Germany, evaluating cost-effectiveness and energy savings potential across different building types and age categories."
  },
  {
    title: "Balancing Heritage Preservation and Energy Efficiency in Historic German Buildings",
    authors: "Wagner, T., Hoffmann, L., & Schulz, E.",
    year: "2022",
    journal: "Journal of Architectural Conservation",
    abstract: "This research presents a framework for assessing intervention strategies in historically significant buildings that balance energy performance improvements with heritage conservation requirements."
  },
  {
    title: "Impact of Occupant Behavior on Residential Energy Consumption in German Multi-family Buildings",
    authors: "Neumann, C., Richter, J., & Krause, M.",
    year: "2021",
    journal: "Building and Environment",
    abstract: "An investigation into how occupant behaviors influence actual energy consumption in residential settings, based on data collected from multi-family buildings across major German cities."
  },
  {
    title: "Regional Variation in Building Energy Performance Standards: A German Perspective",
    authors: "Becker, R., Schuster, H., & Meyer, L.",
    year: "2021",
    journal: "Energy Policy",
    abstract: "This study analyzes the regional variations in building energy performance standards across German federal states and their implications for national energy efficiency goals."
  }
];
```

To add, edit, or remove publications, modify this array.

## Scorecards Page

| Section | File Path | Description |
|---------|-----------|-------------|
| Overall Layout | `src/pages/Scorecards.tsx` | Main container for scorecards landing page |
| Scorecard Cards | `src/components/ScorecardCard.tsx` | Card component for scorecard types |
| Step Progress | `src/components/StepProgress.tsx` | Progress indicator for scorecard selection |
| Building Type | `src/pages/scorecards/BuildingType.tsx` | Building type selection page |
| Building Subtype | `src/pages/scorecards/BuildingSubtype.tsx` | Building subtype selection page |
| Building Region | `src/pages/scorecards/BuildingRegion.tsx` | Region selection page |
| Building Settlement | `src/pages/scorecards/BuildingSettlement.tsx` | Settlement selection page |
| Final Scorecard | `src/pages/scorecards/FinalScorecard.tsx` | Final scorecard display |
| Apartment Block List | `src/pages/scorecards/ApartmentBlockList.tsx` | Special page for apartment blocks |

### Building Images and Data
Building type images and PDF mappings are defined in `src/utils/buildingImages.ts`:
```jsx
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
```

## Contact Page

| Section | File Path | Description |
|---------|-----------|-------------|
| Overall Layout | `src/pages/Contact.tsx` | Main container for contact page |
| Contact Form | `src/pages/Contact.tsx` | Form section with input fields |
| Contact Information | `src/pages/Contact.tsx` | Section with contact details |
| Form Submission Logic | `src/pages/Contact.tsx` | Form handling and toast notifications |

### Contact Information
To update contact information, modify the appropriate sections in Contact.tsx:
```jsx
<div className="flex items-start">
  <div className="flex-shrink-0 bg-urbem-light-gray p-3 rounded-full mr-4">
    <Mail className="h-6 w-6 text-urbem-blue" />
  </div>
  <div>
    <h3 className="text-lg font-semibold text-urbem-blue">Email</h3>
    <p className="text-urbem-gray">contact@gbri-research.de</p>
    <p className="text-urbem-gray">info@gbri-research.de</p>
  </div>
</div>
```

## Common Components

| Component | File Path | Description |
|-----------|-----------|-------------|
| Navbar | `src/components/Navbar.tsx` | Navigation bar used across all pages |
| Footer | `src/components/Footer.tsx` | Footer used across all pages |
| Button | `src/components/ui/button.tsx` | Button component (shadcn) |
| Card | `src/components/ui/card.tsx` | Card component (shadcn) |
| Hero Section | `src/components/HeroSection.tsx` | Hero banner component |
| Research Summary | `src/components/ResearchSummary.tsx` | Research focus cards |
| Methodology Overview | `src/components/MethodologyOverview.tsx` | Methodology steps |
| Call to Action | `src/components/CallToAction.tsx` | CTA section |

## Routing

All routes are defined in `src/App.tsx`:
```jsx
<Routes>
  <Route path="/" element={<Index />} />
  <Route path="/research" element={<Research />} />
  <Route path="/methodology" element={<Methodology />} />
  <Route path="/publications" element={<Publications />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/scorecards" element={<Scorecards />} />
  <Route path="/scorecards/:type" element={<BuildingType />} />
  <Route path="/scorecards/:type/:subtype" element={<BuildingSubtype />} />
  <Route path="/scorecards/:type/:subtype/:region" element={<BuildingRegion />} />
  <Route 
    path="/scorecards/residential/apartment-blocks/:region" 
    element={<ApartmentBlockList />} 
  />
  <Route path="/scorecards/:type/:subtype/:region/:settlement" element={<BuildingSettlement />} />
  <Route path="/scorecards/:type/:subtype/:region/:settlement/:growth" element={<FinalScorecard />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

To add a new page:
1. Create the page component in the src/pages directory
2. Add a route in App.tsx
3. Add links to the page in Navbar.tsx and/or other navigation areas

## Assets and Images

| Asset Type | Location | Usage |
|------------|----------|-------|
| Building Type Images | `src/utils/buildingImages.ts` | Maps building types to image paths |
| Uploaded Images | `/lovable-uploads/` | All uploaded images |
| PDF Files | `/public/*.pdf` | PDF files for scorecards |

### Image Usage Example
In ResearchSummary.tsx:
```jsx
<img 
  src={area.image} 
  alt={area.imageAlt} 
  className="object-cover w-full h-full transition-transform hover:scale-105 duration-300"
/>
```

### Common Image Paths
- Hero section image: `/lovable-uploads/67cc93ce-0ba9-4c84-aff1-7cd08726a9b5.png`
- Call to action image: `/lovable-uploads/c6986aec-fdd3-4281-831c-f683eb7a8a8c.png`
- E3D RWTH Aachen Logo: `/lovable-uploads/e7b2bbf2-0ad4-4dcc-960c-c30c52731286.png`
- Building types (residential): `/lovable-uploads/Residential building.png`

## Quick Reference: How to Update Specific Elements

| Element to Update | File to Edit | What to Change |
|-------------------|--------------|----------------|
| Navigation Links | `src/components/Navbar.tsx` | Edit Link components in both desktop and mobile sections |
| Footer Links | `src/components/Footer.tsx` | Edit Link components in the Quick Links section |
| Contact Email/Phone | `src/components/Footer.tsx` and `src/pages/Contact.tsx` | Update text in address section |
| Hero Section Text | `src/components/HeroSection.tsx` | Edit text inside h1 and p tags |
| Hero Section Image | `src/components/HeroSection.tsx` | Change img src attribute |
| About Section | `src/pages/Index.tsx` | Edit text in the About the Initiative section |
| Research Cards | `src/components/ResearchSummary.tsx` | Edit the researchAreas array at the top |
| Methodology Steps | `src/components/MethodologyOverview.tsx` | Edit the methodologySteps array |
| Publication List | `src/pages/Publications.tsx` | Edit the publications array |
| E3D RWTH Logo & Project Info | `src/pages/Index.tsx` | Edit the logo section at the bottom of main content |
| Research Page Content | `src/pages/Research.tsx` | Edit the specific section by ID |
| Methodology Page Content | `src/pages/Methodology.tsx` | Edit the specific methodology section |
| Contact Form | `src/pages/Contact.tsx` | Edit the form section and handling logic |
| Building Images | `src/utils/buildingImages.ts` | Update the image path mappings |

## Example Scenarios

### To Change Research Card Text:
1. Open `src/components/ResearchSummary.tsx`
2. Find the `researchAreas` array:
```jsx
const researchAreas = [
  {
    title: "Residential Building Analysis",
    description: "Research on energy consumption patterns...",
    // ... other properties
  },
  // ... other research areas
];
```
3. Edit the title or description as needed

### To Change Contact Email:
1. Open `src/components/Footer.tsx` and update the email in:
```jsx
<address className="not-italic text-sm opacity-80">
  <p>Email: contact@gbri-research.de</p>
  // ... other contact info
</address>
```
2. Also open `src/pages/Contact.tsx` and update in the contact information section:
```jsx
<div>
  <h3 className="text-lg font-semibold text-urbem-blue">Email</h3>
  <p className="text-urbem-gray">contact@gbri-research.de</p>
  <p className="text-urbem-gray">info@gbri-research.de</p>
</div>
```

### To Change the HUB4LCA Foundation Number:
1. Open `src/pages/Index.tsx`
2. Find the logo section at the bottom of the main content:
```jsx
<div className="text-center md:text-left">
  <h1 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-3">HUB4LCA</h1>
  <p className="text-lg text-urbem-gray mb-2">Heuristic Urban Building Modelling for Life Cycle Assessments project</p>
  <p className="text-sm text-urbem-gray">Foundation Number: [Please provide foundation number]</p>
</div>
```
3. Replace `[Please provide foundation number]` with the actual foundation number
