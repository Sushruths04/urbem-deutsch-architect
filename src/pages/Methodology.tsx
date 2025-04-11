
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Methodology = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="bg-urbem-blue text-white py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Methodology</h1>
            <p className="text-lg opacity-90 max-w-3xl">
              Our systematic approach to researching German building energy performance and sustainability
            </p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-urbem-blue mb-4">Research Framework</h2>
              <p className="text-urbem-gray mb-6">
                Our methodology follows a structured, scientific approach to ensure the validity and reproducibility of our research findings. The framework consists of four primary phases: data collection, parametric analysis, performance simulation, and validation. This integrated methodology allows us to generate reliable insights about building energy performance across different German architectural contexts.
              </p>
              <div className="bg-urbem-light-gray p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-urbem-blue mb-3">Methodological Principles</h3>
                <ul className="list-disc pl-6 text-urbem-gray">
                  <li>Empirical evidence-based approach</li>
                  <li>Transparency in data sources and processing methods</li>
                  <li>Rigorous statistical analysis and uncertainty quantification</li>
                  <li>Peer review and scientific validation</li>
                  <li>Interdisciplinary collaboration</li>
                </ul>
              </div>
            </section>
            
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-urbem-blue mb-4">Data Collection</h2>
              <p className="text-urbem-gray mb-4">
                Our data collection process involves gathering comprehensive information about building characteristics, energy consumption, and environmental conditions. We utilize multiple data sources to create a robust foundation for analysis.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="border border-urbem-light-blue p-4 rounded-lg">
                  <h3 className="font-semibold text-urbem-blue mb-2">Primary Data Sources</h3>
                  <ul className="list-disc pl-5 text-urbem-gray text-sm">
                    <li>Building surveys and field measurements</li>
                    <li>Energy consumption records</li>
                    <li>Architectural and engineering documentation</li>
                    <li>Occupancy and usage patterns</li>
                  </ul>
                </div>
                <div className="border border-urbem-light-blue p-4 rounded-lg">
                  <h3 className="font-semibold text-urbem-blue mb-2">Secondary Data Sources</h3>
                  <ul className="list-disc pl-5 text-urbem-gray text-sm">
                    <li>German building code archives</li>
                    <li>National statistical databases</li>
                    <li>Meteorological records</li>
                    <li>Industry reports and previous studies</li>
                  </ul>
                </div>
              </div>
              <p className="text-urbem-gray">
                All collected data undergoes rigorous quality assurance processes to identify and correct any inconsistencies or errors before proceeding to the analysis phase.
              </p>
            </section>
            
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-urbem-blue mb-4">Parametric Analysis</h2>
              <p className="text-urbem-gray mb-6">
                Our parametric analysis involves the systematic examination of building components and systems to identify key variables affecting energy performance. This process includes developing detailed models that represent the physical characteristics and operational parameters of the buildings under study.
              </p>
              <div className="bg-urbem-light-gray p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-urbem-blue mb-3">Key Parameters Analyzed</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-medium text-urbem-blue">Building Envelope</h4>
                    <ul className="text-sm text-urbem-gray">
                      <li>Wall construction</li>
                      <li>Roof insulation</li>
                      <li>Window properties</li>
                      <li>Air tightness</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-urbem-blue">Building Systems</h4>
                    <ul className="text-sm text-urbem-gray">
                      <li>HVAC configurations</li>
                      <li>Lighting systems</li>
                      <li>Hot water supply</li>
                      <li>Renewable energy integration</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-urbem-blue">Operational Factors</h4>
                    <ul className="text-sm text-urbem-gray">
                      <li>Occupancy schedules</li>
                      <li>Temperature setpoints</li>
                      <li>Ventilation rates</li>
                      <li>Equipment usage</li>
                    </ul>
                  </div>
                </div>
              </div>
              <p className="text-urbem-gray">
                Through sensitivity analysis, we identify the relative importance of different parameters, allowing us to focus on the most influential factors in our subsequent simulation and modeling work.
              </p>
            </section>
            
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-urbem-blue mb-4">Performance Simulation</h2>
              <p className="text-urbem-gray mb-6">
                We utilize advanced computational tools to simulate building energy performance under various conditions. This includes modeling energy flows, thermal dynamics, and operational efficiency throughout annual cycles.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-urbem-blue mb-3">Simulation Approaches</h3>
                  <ul className="list-disc pl-6 text-urbem-gray">
                    <li>Steady-state energy balance calculations</li>
                    <li>Dynamic thermal simulation</li>
                    <li>Computational fluid dynamics (CFD)</li>
                    <li>Daylight and solar radiation modeling</li>
                    <li>Life cycle assessment (LCA)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-urbem-blue mb-3">Simulation Scenarios</h3>
                  <ul className="list-disc pl-6 text-urbem-gray">
                    <li>Baseline performance assessment</li>
                    <li>Climate change impact scenarios</li>
                    <li>Retrofit and renovation options</li>
                    <li>Operational optimization strategies</li>
                    <li>Cost-benefit analysis of interventions</li>
                  </ul>
                </div>
              </div>
              <p className="text-urbem-gray">
                Our simulation work is conducted using validated software tools that comply with international standards, ensuring the reliability of our results and their comparability with other research in the field.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-urbem-blue mb-4">Validation & Calibration</h2>
              <p className="text-urbem-gray mb-6">
                The final phase of our methodology involves rigorous validation of our models and simulation results against measured data. This ensures that our research findings accurately represent real-world building performance.
              </p>
              <div className="bg-urbem-light-gray p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-urbem-blue mb-3">Validation Methods</h3>
                <ul className="list-disc pl-6 text-urbem-gray">
                  <li>Comparison of simulated energy consumption with measured utility data</li>
                  <li>Verification of indoor environmental conditions against sensor recordings</li>
                  <li>Statistical analysis of prediction accuracy using metrics such as RMSE, CV(RMSE), and NMBE</li>
                  <li>Uncertainty quantification to determine confidence levels in research findings</li>
                </ul>
              </div>
              <p className="text-urbem-gray">
                When discrepancies are identified, we implement calibration techniques to refine our models and improve their predictive capabilities. This iterative process ensures that our research produces reliable insights that can inform policy decisions and design practices.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Methodology;
