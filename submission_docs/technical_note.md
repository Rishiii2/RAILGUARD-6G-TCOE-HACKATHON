# RailGuard-6G: Technical Details and Workflow

## 1. System Architecture Overview

RailGuard-6G is a highly advanced, 6G-native predictive safety system for railway networks. The architecture is composed of four interdependent layers that form a closed-loop cognitive ecosystem:
1. **Sensing Layer:** 6G Cooperative ISAC
2. **Inference Layer:** Edge-AI (Transformers) & Global AI (ST-GNNs + PINNs)
3. **Communication Layer:** Task-Oriented Semantic Communication (ToSC)
4. **Orchestration Layer:** Causal Digital Twin Dashboard

---

## 2. Technical Components In Depth

### 2.1 Cooperative ISAC with OTFS Modulation
Traditional railway safety relies heavily on vision-based cameras, which suffer severely in fog, dust, or heavy rain. RailGuard-6G eliminates this dependency using 6G Integrated Sensing and Communication (ISAC). 
* **Mechanism:** We leverage the communication waveforms as a high-resolution radar. 
* **OTFS:** For high-mobility scenarios (trains at 160+ km/h), traditional OFDM suffers from severe Doppler shifts. We utilize Orthogonal Time Frequency Space (OTFS) modulation, which maps the signal into the Delay-Doppler domain, making the sensing highly robust to velocity.
* **Cooperative RIS:** We simulate Reconfigurable Intelligent Surfaces (RIS) deployed along curved tracks to enable Non-Line-of-Sight (NLOS) sensing, detecting obstacles around blind corners.

### 2.2 Dynamic Spatio-Temporal Graph Transformers & PINNs
To move beyond reactive alarms, we implement predictive algorithms.
* **ST-GNNs:** The entire railway network is modeled as a graph (nodes = trains/stations, edges = tracks). A Spatio-Temporal Graph Neural Network processes kinematic data (speed, location, signal status) to predict multi-hop collision probabilities up to 10 minutes in advance.
* **GraphODE:** For continuous-time trajectory modeling, we employ Ordinary Differential Equations on Graphs (GraphODE), accommodating irregular sensor sampling rates.
* **PINNs:** Physics-Informed Neural Networks model the mechanical stress on the tracks, predicting derailment risks based on physical constraints rather than just statistical anomalies.

### 2.3 Hierarchical Federated Edge-AI (MEC)
Sending raw sensor data to a centralized cloud introduces latency and privacy risks.
* **MEC Deployment:** Inference occurs directly on Multi-Access Edge Computing (MEC) nodes on the trains. We utilize sparse-attention Transformers (e.g., Informer/Autoformer) optimized for time-series anomaly detection with minimal compute.
* **Federated Learning:** Model weights are aggregated across regions using the FedProx/SCAFFOLD algorithms. This handles Non-IID (Independent and Identically Distributed) data variations (e.g., Himalayan tracks vs. plains) and secures data via Differential Privacy.

### 2.4 Task-Oriented Semantic Communication (ToSC)
During a derailment or natural disaster, communication infrastructure is often damaged.
* **JSCC:** Using Joint Source-Channel Coding, the system bypasses traditional bit-level transmission. It extracts the semantic meaning of an emergency (e.g., "Fire, Severity 9, Train B").
* **Resilience:** Even if the channel is suffering from 80% packet loss, the semantic embedding can be received and reconstructed by an LLM-native generative model at the command center, ensuring zero failure for critical alerts.

### 2.5 Causal & Generative Digital Twin
The user interface is a React-based interactive digital twin.
* **Causal Inference:** Unlike standard dashboards that only show current status, our twin uses Do-Calculus. It allows operators to simulate interventions ("what-if" scenarios). If an alert fires, the operator can see the causal effect of hitting the emergency brake versus switching tracks.
* **Automated Orchestration:** The AI automatically classifies the emergency and dispatches NDRF, medical units, and drones to the exact GPS coordinates, minimizing human delay.

---

## 3. Workflow & Data Flow
1. **Sense:** ISAC sensors and onboard IoT devices continuously monitor the environment and track physics.
2. **Edge Inference:** Onboard Transformers analyze the time-series data for immediate anomalies (e.g., sudden vibration spike indicating track fracture).
3. **Graph Prediction:** The central ST-GNN processes the nationwide graph to predict macro-level collisions.
4. **Transmit:** If a critical risk is detected, a semantic alert is generated and transmitted via URLLC/Semantic Comms to the control room.
5. **Orchestrate:** The Digital Twin visualizes the threat, simulates mitigation strategies, and automatically coordinates rescue teams.

---

## 4. Scalability & Implementation Readiness
RailGuard-6G is designed to be hardware-agnostic, running on commodity edge servers (under ₹15,000 per node). By shifting the heavy lifting to federated software architectures and leveraging the upcoming 6G Bharat rollout, the economic viability and scalability across the vast Indian Railway network are highly feasible.
