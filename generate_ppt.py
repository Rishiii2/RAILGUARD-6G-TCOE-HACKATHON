import collections
import collections.abc
from pptx import Presentation
from pptx.util import Inches, Pt

prs = Presentation()

# Helper function to add a standard slide
def add_slide(title_text, content_text):
    slide_layout = prs.slide_layouts[1] # Title and Content
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    content = slide.placeholders[1]
    title.text = title_text
    
    # Simple text setting to avoid formatting issues
    content.text = content_text
    
    # Make font smaller to fit everything
    for paragraph in content.text_frame.paragraphs:
        for run in paragraph.runs:
            run.font.size = Pt(14)

# 1. Title Slide
slide_layout = prs.slide_layouts[0]
slide = prs.slides.add_slide(slide_layout)
slide.shapes.title.text = "RailGuard-6G"
slide.placeholders[1].text = "Predictive Semantic Digital Twin with Causal ISAC-GNN\n\nTeam: [Your Team Name]"

# 2. About the Team
add_slide("About the Team", 
"Team / Individual Name: [Your Team Name]\n"
"Institute / Organisation: [Your Institute]\n"
"Technology Vertical: Communication Tech (5G, 6G) / Artificial Intelligence\n\n"
"Team Members:\n"
"1. [Your Name] - Team Lead & AI Architect\n"
"2. [Member 2] - Telecom Engineer\n"
"3. [Member 3] - Backend Developer\n"
"4. [Member 4] - UI/UX Designer\n"
"5. [Member 5] - Domain Expert")

# 3. Problem Statement & Innovation
add_slide("Problem Statement & Innovation", 
"Problem Statement:\nDevelop a 6G-ready AI-based railway accident early warning and response coordination system.\n\n"
"Your Solution & Its Novelty:\n"
"RailGuard-6G transitions railway safety from reactive monitoring to proactive prediction.\n\n"
"Novelty:\n"
"1. Cooperative ISAC (OTFS): Uses 6G communication waveforms as high-resolution radar.\n"
"2. Causal AI (Do-Calculus): Integrates ST-GNNs with causal inference to simulate 'what-if' interventions.\n"
"3. Semantic Communication (ToSC): Transmits the 'meaning' of an alert, guaranteeing delivery during network degradation.")

# 4. Technical Feasibility & Implementation Readiness
add_slide("Technical Feasibility & Implementation Readiness", 
"Architecture & Design:\n"
"Closed-loop ecosystem. At the Edge (MEC), sparse-attention Transformers detect anomalies via PINNs. Globally, an ST-GNN models the network. Federated Learning (FedProx) securely aggregates these models. A React-based Digital Twin serves as the orchestration layer.\n\n"
"Implementation Approach:\n"
"- AI/ML: PyTorch Geometric, Flower (Federated Learning).\n"
"- Frontend/Dashboard: React (Vite).\n"
"- Telecom Simulation: ns-3 / MATLAB 6G Toolboxes.\n\n"
"Prototype Maturity:\nProof of Concept (PoC) stage. We have a fully functional web-based Digital Twin simulation.")

# 5. Market Readiness & Commercialisation Plan
add_slide("Market Readiness & Commercialisation Plan", 
"Target Market: Indian Railways (Ministry of Railways), Metro Rail Corporations.\n\n"
"Industry Alignment: Aligns with the Government's 'Kavach' modernization and Bharat 6G Vision.\n\n"
"Go-to-Market Strategy:\n"
"1. Pilot Phase: Deploy edge-AI inference modules on high-risk mountainous tracks using 5G.\n"
"2. Integration Phase: Partner with telecom providers to integrate ISAC as 6G towers are deployed.\n"
"3. Licensing: License the Digital Twin dashboard to regional control centers.\n\n"
"Adoption Roadmap:\n"
"- M1-6: Simulation validation. M6-12: HIL testing. Y2+: Commercial rollout.")

# 6. Economic Viability & Scalability
add_slide("Economic Viability & Scalability", 
"Economic Viability:\n"
"Highly cost-effective. By utilizing 6G ISAC, we eliminate the need for thousands of dedicated radar units. The AI runs on commodity edge servers (under ₹15,000 per node).\n\n"
"Cost-Benefit Summary:\n"
"Low hardware overhead. A single averted derailment saves millions of rupees, providing instant ROI.\n\n"
"Scalability Plan:\n"
"Infinitely scalable due to Hierarchical Federated Edge-AI architecture. Processing data at the edge prevents central server bottlenecking.\n\n"
"Long-Term Business Success:\nRevenue model based on an enterprise SaaS tier and B2G contracts.")

# 7. Security, Privacy & Compliance
add_slide("Security, Privacy & Compliance", 
"Security Features:\nZero-trust architecture. Federated Learning ensures raw sensor data never leaves the train's edge node.\n\n"
"Data Privacy:\nPrivacy-by-design via Differential Privacy during federated model aggregation.\n\n"
"Compliance & Standards:\nAdheres to 3GPP Rel-19/20 standards for ISAC and URLLC. Complies with the DPDP Act (India).\n\n"
"System Resilience:\nTask-Oriented Semantic Communication (ToSC) ensures resilience to catastrophic network failures. Alerts are compressed to semantic bases for 99.999% uptime.")

# 8. Prototype Demonstration & Functionality
add_slide("Prototype Demonstration & Functionality", 
"Product / Solution Images:\n[Insert a screenshot of the React dashboard here]\n\n"
"Demo Details:\nLocation: Local Simulation Environment (React Web App).\nDemo link: [Insert link to your YouTube/Drive video here]\n\n"
"Key Functionalities to be Demonstrated:\n"
"1. Real-time visualization of train kinematics via ST-GNN map.\n"
"2. Sudden spike in Risk Score upon ISAC obstacle detection.\n"
"3. Automated dispatch of NDRF/Drone resources.\n"
"4. Execution of a Do-Calculus intervention ('Emergency Brake').")

# 9. Additional Information & Closing
add_slide("Additional Information & Closing", 
"Additional Details:\n"
"Our architecture incorporates 'Causal Inference' (Do-Calculus). Standard AI only predicts what will happen based on correlation. Our Causal AI allows operators to see what *would* happen if they take specific actions, making it a true cognitive assistant.\n\n"
"References & Links:\n"
"- GitHub Repository: https://github.com/Rishiii2/RAILGUARD-6G-TCOE-HACKATHON\n\n"
"Thank you for your submission.")

prs.save('C:/Users/rishi/Downloads/RailGuard-6G/RailGuard_6G_PreFilled_Pitch.pptx')
