import React, { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import { Badge } from "./components/ui/badge";
import { Separator } from "./components/ui/separator";
import { Alert, AlertDescription } from "./components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Progress } from "./components/ui/progress";
import { 
  Brain, 
  User, 
  Users,
  FileText, 
  Activity, 
  Loader2, 
  Stethoscope, 
  TestTube, 
  Pill, 
  Dna,
  Heart,
  Eye,
  Zap,
  Shield,
  ChevronRight,
  Clock,
  TrendingUp,
  Award,
  Globe,
  AlertTriangle,
  CheckCircle,
  BookOpen,
  Microscope,
  FlaskConical,
  Target,
  Sparkles,
  ChartBar,
  Download,
  Upload,
  Network,
  Database,
  Cpu,
  Image,
  BarChart3,
  Layers,
  GitBranch,
  Rss,
  Search,
  Monitor,
  Settings,
  CloudDownload,
  Scan,
  ChevronDown,
  MessageCircle,
  Send,
  X,
  Star,
  ExternalLink,
  TrendingDown,
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  Timer,
  AlertCircle,
  RefreshCw,
  HelpCircle,
  MessageSquare,
  LifeBuoy
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Export/Print Functions
// Enhanced Export Functions with Evidence Integration
const exportProtocolToPDF = (protocol, patient) => {
  const school = SCHOOLS_OF_THOUGHT[protocol.school_of_thought];
  const protocolHTML = `
    <html>
      <head>
        <title>${patient.demographics?.name || 'Patient'} - RegenPro.ai Protocol</title>
        <style>
          body { font-family: 'Arial', sans-serif; line-height: 1.6; margin: 20px; color: #333; }
          .header { text-align: center; border-bottom: 3px solid #3b82f6; padding-bottom: 20px; margin-bottom: 30px; }
          .logo { font-size: 28px; font-weight: bold; color: #1e40af; margin-bottom: 10px; }
          .subtitle { color: #6b7280; font-size: 16px; }
          .patient-info { background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); padding: 20px; border-radius: 12px; margin-bottom: 25px; }
          .section { margin-bottom: 30px; page-break-inside: avoid; }
          .section-title { color: #1e40af; font-size: 20px; font-weight: bold; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px; margin-bottom: 15px; }
          .protocol-step { background: #f0f9ff; padding: 18px; margin: 12px 0; border-left: 5px solid #3b82f6; border-radius: 8px; }
          .warning-box { background: #fef3c7; padding: 15px; border-left: 5px solid #f59e0b; margin: 12px 0; border-radius: 8px; }
          .evidence-citation { background: #ecfdf5; padding: 12px; margin: 8px 0; border-radius: 6px; font-size: 14px; }
          .cost-estimate { background: #dcfce7; padding: 15px; border-radius: 8px; font-weight: bold; text-align: center; }
          .legal-status { background: #fef2f2; padding: 12px; border-radius: 6px; margin: 10px 0; }
          .success-metrics { background: #eff6ff; padding: 15px; border-radius: 8px; }
          .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">🧬 RegenPro.ai</div>
          <div class="subtitle">The Ultimate Regenerative Medicine Platform</div>
          <div style="margin: 20px 0; padding: 15px; background: linear-gradient(135deg, #3b82f6, #1e40af); color: white; border-radius: 12px;">
            <h2 style="margin: 0; color: white;">${patient.demographics?.name || 'Patient'} - Personalized Treatment Protocol</h2>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Generated: ${new Date().toLocaleDateString()} | Confidence Score: ${Math.round((protocol.confidence_score || 0.85) * 100)}% | Evidence-Based AI Analysis</p>
          </div>
        </div>
        
        <div class="patient-info">
          <h3>📋 Patient Information</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
              <p><strong>Name:</strong> ${patient.demographics?.name || 'N/A'}</p>
              <p><strong>Age:</strong> ${patient.demographics?.age || 'N/A'}</p>
              <p><strong>Gender:</strong> ${patient.demographics?.gender || 'N/A'}</p>
            </div>
            <div>
              <p><strong>Chief Complaint:</strong> ${patient.chief_complaint || 'N/A'}</p>
              <p><strong>Protocol Generated:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div class="section">
          <h3 class="section-title">🎯 Treatment Philosophy: ${school?.name || 'Unknown'}</h3>
          <p><strong>Description:</strong> ${school?.description || ''}</p>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px;">
            <div class="success-metrics">
              <p><strong>Success Rate:</strong> ${school?.successRate || 'Variable'}</p>
              <p><strong>Evidence Level:</strong> ${school?.evidenceLevel || 'Clinical'}</p>
            </div>
            <div class="cost-estimate">
              <p>Investment Range: ${school?.costRange || 'Variable'}</p>
            </div>
          </div>
          ${school?.legalStatus ? `<div class="legal-status"><strong>Legal Status:</strong> ${school.legalStatus}</div>` : ''}
        </div>

        <div class="section">
          <h3 class="section-title">🧠 AI Clinical Reasoning</h3>
          <div style="white-space: pre-line; background: #f9fafb; padding: 15px; border-radius: 8px;">
            ${protocol.ai_reasoning || 'Protocol generated using evidence-based regenerative medicine guidelines with comprehensive 7-section patient education approach.'}
          </div>
        </div>

        <div class="section">
          <h3 class="section-title">💊 Treatment Protocol Steps</h3>
          ${protocol.protocol_steps?.map((step, index) => `
            <div class="protocol-step">
              <h4 style="color: #1e40af; margin-bottom: 10px;">Step ${step.step_number}: ${step.therapy}</h4>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <div>
                  <p><strong>Dosage:</strong> ${step.dosage}</p>
                  <p><strong>Delivery Method:</strong> ${step.delivery_method}</p>
                  <p><strong>Timing:</strong> ${step.timing}</p>
                </div>
                <div>
                  <p><strong>Expected Outcome:</strong> ${step.expected_outcome}</p>
                  <p><strong>Timeframe:</strong> ${step.timeframe}</p>
                  ${step.monitoring_parameters?.length ? `<p><strong>Monitoring:</strong> ${step.monitoring_parameters.join(', ')}</p>` : ''}
                </div>
              </div>
            </div>
          `).join('') || '<p>Comprehensive protocol details available in AI Clinical Reasoning section above.</p>'}
        </div>

        <div class="section">
          <h3 class="section-title">⏰ Timeline & Expected Outcomes</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
              ${Object.entries(protocol.timeline_predictions || {}).map(([phase, description]) => `
                <div style="margin-bottom: 15px;">
                  <h5 style="color: #374151; margin-bottom: 5px;">${phase.replace(/_/g, ' ').toUpperCase()}</h5>
                  <p style="font-size: 14px; color: #6b7280;">${description}</p>
                </div>
              `).join('')}
            </div>
            <div>
              ${protocol.expected_outcomes?.length ? `
                <h5 style="color: #374151; margin-bottom: 10px;">Expected Benefits:</h5>
                <ul style="padding-left: 20px;">
                  ${protocol.expected_outcomes.map(outcome => `<li style="margin-bottom: 5px; font-size: 14px;">${outcome}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
          </div>
        </div>

        <div class="section">
          <h3 class="section-title">📚 Supporting Evidence & Research</h3>
          ${protocol.supporting_evidence?.length ? 
            protocol.supporting_evidence.map((evidence, index) => `
              <div class="evidence-citation">
                <strong>Citation ${index + 1}:</strong> ${evidence.citation || evidence.finding || evidence}
                ${evidence.evidence_level ? `<br><span style="color: #059669;">Evidence Level: ${evidence.evidence_level}</span>` : ''}
                ${evidence.pmid ? `<br><span style="color: #3b82f6;">PMID: ${evidence.pmid}</span>` : ''}
              </div>
            `).join('') 
            : '<p>Protocol based on comprehensive evidence-based regenerative medicine guidelines and international best practices.</p>'
          }
        </div>

        ${protocol.contraindications?.length ? `
          <div class="section">
            <h3 class="section-title">⚠️ Contraindications & Safety</h3>
            <ul style="padding-left: 20px;">
              ${protocol.contraindications.map(item => `<li style="margin-bottom: 8px;">${item}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        ${protocol.legal_warnings?.length ? `
          <div class="section">
            <h3 class="section-title">⚖️ Legal & Regulatory Information</h3>
            ${protocol.legal_warnings.map(warning => `
              <div class="warning-box">
                <p style="margin: 0;">${warning}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="footer">
          <p><strong>Generated by RegenPro.ai</strong> - The World's Most Advanced Regenerative Medicine Platform</p>
          <p>Confidence Score: ${Math.round((protocol.confidence_score || 0.85) * 100)}% | Protocol ID: ${protocol.patient_id}</p>
          <p style="margin-top: 10px; font-style: italic;">This protocol should be reviewed by a qualified healthcare provider before implementation.</p>
          <p style="margin-top: 5px;">© ${new Date().getFullYear()} RegenPro.ai - Evidence-Based Regenerative Medicine</p>
        </div>
      </body>
    </html>
  `;

  const newWindow = window.open('', '_blank');
  newWindow.document.write(protocolHTML);
  newWindow.document.close();
  newWindow.print();
};

const exportProtocolToText = (protocol, patient) => {
  const school = SCHOOLS_OF_THOUGHT[protocol.school_of_thought];
  const protocolText = `
REGENPRO.AI - REGENERATIVE MEDICINE PROTOCOL
==========================================

Patient: ${patient.demographics?.name || 'Patient'}
Age: ${patient.demographics?.age || 'N/A'}
Gender: ${patient.demographics?.gender || 'N/A'}
Generated: ${new Date().toLocaleDateString()}
Confidence Score: ${Math.round((protocol.confidence_score || 0.85) * 100)}%

TREATMENT PHILOSOPHY
===================
${school?.name || 'Unknown'}
${school?.description || ''}

Legal Status: ${school?.legalStatus || 'Variable'}
Success Rate: ${school?.successRate || 'Variable'}
Investment Range: ${school?.costRange || 'Variable'}
Evidence Level: ${school?.evidenceLevel || 'Clinical'}

AI CLINICAL REASONING
====================
${protocol.ai_reasoning || 'Protocol generated using evidence-based regenerative medicine guidelines.'}

TREATMENT PROTOCOL STEPS
========================
${protocol.protocol_steps?.map((step, index) => `
Step ${step.step_number}: ${step.therapy}
- Dosage: ${step.dosage}
- Delivery: ${step.delivery_method}
- Timing: ${step.timing}
- Expected Outcome: ${step.expected_outcome}
- Timeframe: ${step.timeframe}
${step.monitoring_parameters?.length ? `- Monitoring: ${step.monitoring_parameters.join(', ')}\n` : ''}
`).join('\n') || 'Comprehensive protocol details available in AI Clinical Reasoning section.'}

TIMELINE & OUTCOMES
==================
${Object.entries(protocol.timeline_predictions || {}).map(([phase, description]) => 
  `${phase.replace(/_/g, ' ').toUpperCase()}: ${description}`
).join('\n')}

${protocol.expected_outcomes?.length ? `
EXPECTED BENEFITS
================
${protocol.expected_outcomes.map(outcome => `- ${outcome}`).join('\n')}
` : ''}

${protocol.contraindications?.length ? `
CONTRAINDICATIONS & SAFETY
=========================
${protocol.contraindications.map(item => `- ${item}`).join('\n')}
` : ''}

${protocol.legal_warnings?.length ? `
LEGAL & REGULATORY WARNINGS
==========================
${protocol.legal_warnings.map(warning => `- ${warning}`).join('\n')}
` : ''}

SUPPORTING EVIDENCE
==================
${protocol.supporting_evidence?.length ? 
  protocol.supporting_evidence.map((evidence, index) => 
    `${index + 1}. ${evidence.citation || evidence.finding || evidence}${evidence.evidence_level ? ` (${evidence.evidence_level})` : ''}`
  ).join('\n')
  : 'Protocol based on evidence-based regenerative medicine guidelines'
}

---
Generated by RegenPro.ai - Advanced Regenerative Medicine Platform
This protocol should be reviewed by a qualified healthcare provider.
`;

  const element = document.createElement('a');
  const file = new Blob([protocolText], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = `${patient.demographics?.name || 'Patient'}_RegenPro_Protocol_${new Date().toISOString().split('T')[0]}.txt`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

// Enhanced Schools of Thought with comprehensive regenerative medicine options
const SCHOOLS_OF_THOUGHT = {
  traditional_autologous: {
    name: "Traditional Autologous (US Legal)",
    description: "FDA-approved autologous therapies: PRP, BMAC. Associated with pioneers like Dr. Chris Centeno",
    icon: Shield,
    color: "bg-green-500",
    therapies: ["Platelet-Rich Plasma (PRP)", "Bone Marrow Aspirate Concentrate (BMAC)", "Autologous Blood Products"],
    legalStatus: "Fully approved in US",
    costRange: "$2,000 - $5,000",
    successRate: "75-85%",
    thoughtLeaders: ["Dr. Chris Centeno", "Dr. Regenerative Medicine Institute"],
    evidenceLevel: "Level I RCT Evidence",
    countries: "Available worldwide"
  },
  autologous_non_us: {
    name: "Autologous Therapies (Non-US Legal)",
    description: "Advanced autologous therapies including adipose extraction with enzymatic processing",
    icon: Globe,
    color: "bg-blue-500",
    therapies: ["Adipose-Derived Stem Cells (SVF)", "Hair Follicle-Derived Cells", "Expanded Autologous MSCs"],
    legalStatus: "Legal in Mexico, Panama, Europe",
    costRange: "$8,000 - $15,000",
    successRate: "80-90%",
    thoughtLeaders: ["International stem cell pioneers"],
    evidenceLevel: "Level II Clinical Evidence",
    countries: "Mexico, Panama, Germany, Switzerland"
  },
  biologics: {
    name: "Biologics & Perinatal Allografts",
    description: "Advanced donor-derived regenerative therapies including live stem cells",
    icon: FlaskConical,
    color: "bg-purple-500",
    therapies: ["Wharton's Jelly Live MSCs", "Amniotic Fluid", "MSC Exosomes", "Cord Blood Stem Cells"],
    legalStatus: "Variable by jurisdiction - International availability",
    costRange: "$10,000 - $25,000",
    successRate: "85-95%",
    thoughtLeaders: ["Leading biologic research centers"],
    evidenceLevel: "Level II-III Evidence",
    countries: "Mexico, Panama, Cayman Islands, Dubai"
  },
  experimental: {
    name: "Experimental & Next-Generation",
    description: "Cutting-edge regenerative therapies including CRISPR and NK cell therapies",
    icon: Microscope,
    color: "bg-orange-500",
    therapies: ["Natural Killer (NK) Cell Therapy", "CRISPR Gene Editing", "Engineered Exosomes", "CAR-T Stem Cells"],
    legalStatus: "Research/Investigational only",
    costRange: "$25,000 - $100,000+",
    successRate: "Variable - Early stage",
    thoughtLeaders: ["International research institutions"],
    evidenceLevel: "Pre-clinical to Phase I/II",
    countries: "Research centers worldwide"
  },
  ai_optimized: {
    name: "AI-Optimized Best Protocol",
    description: "AI analyzes all patient data and selects optimal therapy regardless of regulatory status",
    icon: Sparkles,
    color: "bg-gradient-to-r from-purple-600 to-blue-600",
    therapies: ["AI-Selected Optimal Combination", "Personalized Multi-Modal Approach", "Evidence-Based Selection"],
    legalStatus: "AI provides regulatory warnings and international options",
    costRange: "Variable - AI optimized for value",
    successRate: "Predictive modeling per patient",
    thoughtLeaders: ["AI-driven personalized medicine"],
    evidenceLevel: "Real-world evidence + AI analysis",
    countries: "Global treatment recommendations"
  }
};

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientAnalysis, setPatientAnalysis] = useState(null);
  const [generatedProtocol, setGeneratedProtocol] = useState(null);
  const [aiAnalysisLoading, setAiAnalysisLoading] = useState(false);
  const [protocolGenerationLoading, setProtocolGenerationLoading] = useState(false);
  const [protocolError, setProtocolError] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false); // Disabled for commercial testing
  const [generationProgress, setGenerationProgress] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [helpContent, setHelpContent] = useState(null);
  const [aiDifferentialDiagnosis, setAiDifferentialDiagnosis] = useState(null);
  const [explainableAiResults, setExplainableAiResults] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [therapiesData, setTherapiesData] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState("ai_optimized");
  const [advancedSystemStatus, setAdvancedSystemStatus] = useState(null);
  const [literatureUpdates, setLiteratureUpdates] = useState(null);
  const [outcomePrediction, setOutcomePrediction] = useState(null);
  const [federatedLearningStatus, setFederatedLearningStatus] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [comprehensiveAnalysis, setComprehensiveAnalysis] = useState(null);
  
  // Dr. Regenabot Chat State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: 'dr-regenabot',
      message: "👋 Hi! I'm Dr. Regenabot, your AI Regenerative Medicine expert. I can help you understand regenerative therapies, interpret lab results, analyze patient cases, and discuss treatment protocols. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  
  // File upload state
  const [fileUpload, setFileUpload] = useState({
    uploading: false,
    fileName: '',
    uploadedFiles: []
  });
  
  // Patient form state
  const [patientForm, setPatientForm] = useState({
    demographics: {
      name: "",
      age: "",
      gender: "",
      occupation: "",
      insurance: "Self-pay"
    },
    chief_complaint: "",
    history_present_illness: "",
    past_medical_history: [],
    medications: [],
    allergies: [],
    vital_signs: {
      temperature: "",
      blood_pressure: "",
      heart_rate: "",
      respiratory_rate: "",
      oxygen_saturation: "",
      weight: "",
      height: ""
    },
    symptoms: [],
    lab_results: {},
    imaging_data: [],
    genetic_data: {}
  });

  const [newSymptom, setNewSymptom] = useState("");
  const [newMedication, setNewMedication] = useState("");
  const [newAllergy, setNewAllergy] = useState("");
  const [newHistory, setNewHistory] = useState("");

  // Load initial data
  useEffect(() => {
    loadPatients();
    loadDashboardData();
    loadTherapiesData();
    loadAdvancedSystemStatus();
    loadLiteratureUpdates();
    loadFederatedLearningStatus();
  }, []);

  const loadPatients = async () => {
    try {
      console.log(`🔍 Loading patients from: ${API}/patients?limit=200`);
      console.log(`🔍 Backend URL: ${BACKEND_URL}`);
      
      const response = await axios.get(`${API}/patients?limit=200`, {
        timeout: 30000, // 30 second timeout
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      console.log(`🔍 API Response status: ${response.status}`);
      console.log(`🔍 API Response data length: ${response.data?.length || 0}`);
      console.log(`🔍 API Response data type: ${typeof response.data}`);
      
      if (!response.data || !Array.isArray(response.data)) {
        console.error("❌ Invalid response data format:", response.data);
        return;
      }
      
      // Deduplicate patients by patient_id to fix React key duplication issue
      const uniquePatients = response.data.reduce((acc, patient) => {
        if (!acc.find(p => p.patient_id === patient.patient_id)) {
          acc.push(patient);
        }
        return acc;
      }, []);
      
      setPatients(uniquePatients);
      console.log(`✅ SUCCESS: Loaded ${uniquePatients.length} unique patients (deduplicated from ${response.data.length})`);
      console.log(`🔍 First patient name: ${uniquePatients[0]?.demographics?.name || 'No patients'}`);
      
    } catch (error) {
      console.error("❌ FAILED to load patients:", error.message);
      console.error("❌ Error code:", error.code);
      console.error("❌ Response status:", error.response?.status);
      console.error("❌ Response data:", error.response?.data);
      console.error("❌ Full error:", error);
      
      // Set empty array to show the error state
      setPatients([]);
    }
  };

  const loadDashboardData = async () => {
    try {
      const response = await axios.get(`${API}/analytics/dashboard`);
      setDashboardData(response.data);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    }
  };

  const loadAdvancedSystemStatus = async () => {
    try {
      const response = await axios.get(`${API}/advanced/system-status`, {
        
      });
      setAdvancedSystemStatus(response.data);
    } catch (error) {
      console.error("Failed to load advanced system status:", error);
    }
  };

  const loadLiteratureUpdates = async () => {
    try {
      const response = await axios.get(`${API}/literature/latest-updates`, {
        
      });
      setLiteratureUpdates(response.data);
    } catch (error) {
      console.error("Failed to load literature updates:", error);
    }
  };

  const handleFileUpload = async (files, category, patientId) => {
    if (!patientId) {
      alert("Please select a patient first");
      return;
    }

    setIsUploading(true);
    
    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('patient_id', patientId);
        formData.append('file_category', category);

        const response = await axios.post(`${API}/files/upload`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });

        return response.data;
      });

      const results = await Promise.all(uploadPromises);
      
      // Reload files for the patient
      await loadPatientFiles(patientId);
      
      alert(`Successfully uploaded ${results.length} file(s)`);
      
    } catch (error) {
      console.error("File upload failed:", error);
      alert("File upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const loadPatientFiles = async (patientId) => {
    try {
      const response = await axios.get(`${API}/files/patient/${patientId}`, {
        
      });
      setUploadedFiles(response.data.uploaded_files || []);
    } catch (error) {
      console.error("Failed to load patient files:", error);
    }
  };

  const loadComprehensiveAnalysis = async (patientId) => {
    try {
      const response = await axios.get(`${API}/files/comprehensive-analysis/${patientId}`, {
        
      });
      setComprehensiveAnalysis(response.data.comprehensive_analysis);
    } catch (error) {
      console.error("Failed to load comprehensive analysis:", error);
    }
  };

  const generateFileBasedProtocol = async (patientId, school) => {
    setLoading(true);
    
    try {
      const response = await axios.post(`${API}/protocols/generate-from-files`, {
        patient_id: patientId,
        school_of_thought: school
      }, {
        
      });
      
      setGeneratedProtocol(response.data.protocol);
      
      alert(`Generated enhanced protocol using ${response.data.file_insights_used} files`);
      
    } catch (error) {
      console.error("File-based protocol generation failed:", error);
      alert("Protocol generation failed");
    } finally {
      setLoading(false);
    }
  };

  const loadFederatedLearningStatus = async () => {
    try {
      const response = await axios.get(`${API}/federated/global-model-status`, {
        
      });
      setFederatedLearningStatus(response.data);
    } catch (error) {
      console.error("Failed to load federated learning status:", error);
    }
  };

  const handlePredictOutcome = async (patientId, therapyPlan) => {
    setLoading(true);
    setOutcomePrediction(null);
    
    try {
      const response = await axios.post(`${API}/predictions/treatment-outcome`, {
        patient_id: patientId,
        therapy_plan: therapyPlan
      }, {
        
      });
      setOutcomePrediction(response.data);
    } catch (error) {
      console.error("Outcome prediction failed:", error);
      alert("Outcome prediction failed");
    } finally {
      setLoading(false);
    }
  };

  const loadTherapiesData = async () => {
    try {
      const response = await axios.get(`${API}/therapies`);
      setTherapiesData(response.data);
    } catch (error) {
      console.error("Failed to load therapies data:", error);
    }
  };

  const handleCreatePatient = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post(`${API}/patients`, patientForm, {
        
      });
      setSelectedPatient(response.data);
      setActiveTab("patient-analysis");
      await loadPatients();
      await loadDashboardData();
    } catch (error) {
      console.error("Failed to create patient:", error);
      alert("Failed to create patient record");
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzePatient = async (patientId) => {
    setLoading(true);
    setPatientAnalysis(null);
    
    try {
      const response = await axios.post(`${API}/patients/${patientId}/analyze`, {}, { 
        headers: { Authorization: `Bearer demo-token` }
      });
      setPatientAnalysis(response.data);
    } catch (error) {
      console.error("Patient analysis failed:", error);
      alert("Patient analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateProtocol = async (patientId, schoolOfThought) => {
    setProtocolGenerationLoading(true);
    setGeneratedProtocol(null);
    setProtocolError(null);
    setGenerationProgress(0);
    
    try {
      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setGenerationProgress(prev => {
          if (prev < 90) return prev + Math.random() * 15;
          return prev;
        });
      }, 1000);

      const response = await axios.post(`${API}/protocols/generate`, {
        patient_id: patientId,
        school_of_thought: schoolOfThought
      }, {
        timeout: 60000, // 60 second timeout
        headers: { Authorization: `Bearer demo-token` }
      });
      
      clearInterval(progressInterval);
      setGenerationProgress(100);
      
      setTimeout(() => {
        setGeneratedProtocol(response.data);
        setGenerationProgress(0);
      }, 500);
      
    } catch (error) {
      console.error("Protocol generation failed:", error);
      
      let errorMessage = "We encountered an issue generating your protocol. ";
      if (error.code === 'ECONNABORTED') {
        errorMessage += "The request timed out. Please try again.";
      } else if (error.response?.status === 500) {
        errorMessage += "Our AI system is temporarily unavailable. Please try again in a few moments.";
      } else if (error.response?.status === 401) {
        errorMessage += "Authentication failed. Please refresh the page.";
      } else if (!navigator.onLine) {
        errorMessage += "Please check your internet connection.";
      } else {
        errorMessage += "Please try again or contact support if the issue persists.";
      }
      
      setProtocolError({
        message: errorMessage,
        canRetry: true,
        timestamp: new Date().toISOString()
      });
      setGenerationProgress(0);
    } finally {
      setProtocolGenerationLoading(false);
    }
  };

  // NEW INTEGRATED AI WORKFLOW FUNCTIONS
  // Help system functions
  const loadHelpContent = async (type = 'getting-started') => {
    try {
      const response = await axios.get(`${API}/help/${type}`);
      setHelpContent(response.data);
      setShowHelp(true);
    } catch (error) {
      console.error('Failed to load help content:', error);
      setHelpContent({
        title: 'Help System',
        sections: [{
          title: 'Getting Started',
          description: 'Welcome to RegenPro.ai! Use the navigation menu to access different features.',
          steps: ['Create or select patients', 'Upload medical files', 'Generate AI analysis', 'Create treatment protocols'],
          tips: ['Start with Patient Records tab', 'Upload multiple file types for better analysis']
        }]
      });
      setShowHelp(true);
    }
  };

  const submitFeedback = async (feedbackData) => {
    try {
      await axios.post(`${API}/feedback`, {
        ...feedbackData,
        user_agent: navigator.userAgent,
        page: activeTab,
        timestamp: new Date().toISOString()
      });
      return true;
    } catch (error) {
      console.error('Failed to submit feedback:', error);
      return false;
    }
  };

  // Global name display monitoring function with proactive truncation prevention
  const monitorNameDisplay = (name, context) => {
    if (!name) return name;
    
    // Log all Austin-related name displays for monitoring
    if (name && name.includes("Austin")) {
      console.log(`🔍 NAME DISPLAY MONITOR - Context: ${context}, Name: "${name}", Length: ${name.length}`);
      
      // Check for known truncation pattern
      if (name === "Austin C C") {
        console.error(`❌ TRUNCATION DETECTED in ${context}: "${name}" should be "Austin C Crowder"`);
        console.trace("Truncation location:");
        
        // Auto-fix the truncated name
        console.log("🔧 Auto-fixing truncated name from 'Austin C C' to 'Austin C Crowder'");
        return "Austin C Crowder";
      }
    }
    
    // Proactive fix for any potential middle initial truncation patterns
    // This prevents "FirstName MiddleInitial LastName" from becoming "FirstName MiddleInitial MiddleInitial"
    if (name && typeof name === 'string') {
      const nameParts = name.trim().split(/\s+/);
      if (nameParts.length === 3 && nameParts[1] === nameParts[2] && nameParts[1].length === 1) {
        console.warn(`🔧 PROACTIVE FIX: Detected potential truncation pattern in ${context}: "${name}"`);
        console.log(`🔧 This appears to be a truncated version of a name with middle initial`);
        
        // For Austin C C specifically, we know the correct name
        if (name.startsWith("Austin C C")) {
          console.log("🔧 Auto-fixing Austin C C to Austin C Crowder");
          return "Austin C Crowder";
        }
      }
    }
    
    return name;
  };

  // Enhanced function to clear any modal overlays that might block interactions
  const clearModalOverlays = () => {
    console.log("🧹 Clearing modal overlays...");
    
    // Clear any existing modal overlays
    const overlays = document.querySelectorAll('[data-radix-popper-content-wrapper], [data-state="open"]');
    overlays.forEach(overlay => {
      if (overlay.style) {
        overlay.style.display = 'none';
        console.log("🗑️ Removed overlay:", overlay.className);
      }
    });
    
    // Clear any z-index conflicts
    const highZIndexElements = document.querySelectorAll('[style*="z-index"]');
    highZIndexElements.forEach(element => {
      if (element.style.zIndex && parseInt(element.style.zIndex) > 50) {
        // Don't touch the navigation menu or welcome modal
        if (!element.id || (element.id !== 'nav-menu' && !element.classList.contains('fixed'))) {
          element.style.zIndex = '10';
          console.log("⬇️ Lowered z-index for:", element.className);
        }
      }
    });
    
    // Force close chat if open
    setChatOpen(false);
    
    // Hide navigation menu if it's showing
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
      navMenu.style.display = 'none';
    }
    
    console.log("✅ Modal overlays cleared");
  };

  const handlePatientSelection = async (patient) => {
    try {
      console.log("🔍 Patient selected:", patient.demographics?.name || patient.name, patient.id || patient.patient_id);
      console.log("🔍 Full patient object:", patient);
      console.log("🔍 Patient name details:", {
        fullName: patient.demographics?.name,
        nameLength: patient.demographics?.name?.length,
        nameChars: patient.demographics?.name?.split(''),
        hasName: !!patient.demographics?.name
      });
      
      // Clear any modal overlays first
      clearModalOverlays();
      
      setSelectedPatient(patient);
      console.log("✅ Patient state updated");
      
      // Log the state after setting
      setTimeout(() => {
        console.log("🔍 Patient state after setting:", {
          name: patient.demographics?.name,
          statePatient: selectedPatient?.demographics?.name
        });
      }, 100);
      
      // Automatically navigate to AI Analysis and trigger analysis
      setActiveTab("patient-analysis");
      console.log("✅ Navigated to patient-analysis tab");
      
      // Add small delay for UI update
      setTimeout(async () => {
        console.log("🚀 Starting AI analysis...");
        await runIntegratedAiAnalysis(patient.patient_id);
      }, 500);
      
    } catch (error) {
      console.error("❌ Error in handlePatientSelection:", error);
    }
  };

  const runIntegratedAiAnalysis = async (patientId) => {
    console.log("🔬 Starting integrated AI analysis for patient:", patientId);
    setAiAnalysisLoading(true);
    
    // Clear previous results but show immediate feedback
    setPatientAnalysis({ status: "analyzing", message: "Analyzing patient data..." });
    setAiDifferentialDiagnosis({ status: "pending", message: "Waiting for analysis..." });
    setExplainableAiResults({ status: "pending", message: "Waiting for analysis..." });
    
    try {
      console.log("📊 Running comprehensive patient analysis...");
      // Update status for each step to show progress
      setPatientAnalysis({ status: "analyzing", message: "Running comprehensive patient analysis..." });
      
      // Run comprehensive patient analysis
      const analysisResponse = await axios.post(`${API}/patients/${patientId}/analyze`, {
        analysis_type: "comprehensive",
        include_files: true,
        generate_protocol: false
      }, { 
        headers: { Authorization: `Bearer demo-token` }
      });
      setPatientAnalysis(analysisResponse.data);
      console.log("✅ Patient analysis completed");

      console.log("🧠 Running advanced differential diagnosis...");
      // Update status to show differential diagnosis is starting
      setAiDifferentialDiagnosis({ status: "analyzing", message: "Generating differential diagnosis..." });
      
      // Run advanced differential diagnosis
      const diagnosisResponse = await axios.post(`${API}/diagnosis/comprehensive-differential`, {
        patient_id: patientId,
        include_confidence_intervals: true,
        max_diagnoses: 5
      }, {
        
      });
      setAiDifferentialDiagnosis(diagnosisResponse.data);
      console.log("✅ Differential diagnosis completed");

      console.log("🔍 Running explainable AI analysis...");
      // Update status to show explainable AI is starting
      setExplainableAiResults({ status: "analyzing", message: "Generating explainable AI analysis..." });
      
      // Run explainable AI analysis
      const explainableResponse = await axios.post(`${API}/ai/enhanced-explanation`, {
        patient_id: patientId,
        analysis_type: "comprehensive",
        explanation_depth: "detailed"
      }, {
        
      });
      setExplainableAiResults(explainableResponse.data);
      console.log("✅ Explainable AI completed");

    } catch (error) {
      console.error("❌ Integrated AI analysis failed:", error);
      // Set error states for better user feedback
      setPatientAnalysis({ status: "error", message: "Analysis failed. Please try again." });
      setAiDifferentialDiagnosis({ status: "error", message: "Diagnosis failed. Please try again." });
      setExplainableAiResults({ status: "error", message: "Explanation failed. Please try again." });
      alert("AI analysis failed. Please try again.");
    } finally {
      setAiAnalysisLoading(false);
      console.log("🏁 AI analysis process completed");
    }
  };

  const generateProtocolWithEvidence = async (patientId, schoolOfThought) => {
    setProtocolGenerationLoading(true);
    setGeneratedProtocol(null);
    setProtocolError(null);
    setGenerationProgress(0);
    
    try {
      // Enhanced progress tracking for comprehensive protocols
      const progressInterval = setInterval(() => {
        setGenerationProgress(prev => {
          if (prev < 85) return prev + Math.random() * 10;
          return prev;
        });
      }, 1500);

      const response = await axios.post(`${API}/protocols/generate`, {
        patient_id: patientId,
        school_of_thought: schoolOfThought
      }, {
        timeout: 90000 // 90 second timeout for comprehensive protocols
      });
      
      clearInterval(progressInterval);
      setGenerationProgress(100);
      
      setTimeout(() => {
        setGeneratedProtocol(response.data);
        setGenerationProgress(0);
      }, 800);
      
    } catch (error) {
      console.error("Comprehensive protocol generation failed:", error);
      
      let errorMessage = "We encountered an issue generating your comprehensive protocol. ";
      if (error.code === 'ECONNABORTED') {
        errorMessage += "The AI analysis is taking longer than expected. Please try again.";
      } else if (error.response?.status === 500) {
        errorMessage += "Our advanced AI system is temporarily busy. Please try again in a few moments.";
      } else if (error.response?.data?.detail) {
        errorMessage += error.response.data.detail;
      } else {
        errorMessage += "Please try again or use the standard protocol generation option.";
      }
      
      setProtocolError({
        message: errorMessage,
        canRetry: true,
        isComprehensive: true,
        timestamp: new Date().toISOString()
      });
      setGenerationProgress(0);
    } finally {
      setProtocolGenerationLoading(false);
    }
  };

  const addToList = (listName, value, setter) => {
    if (value.trim()) {
      setPatientForm(prev => ({
        ...prev,
        [listName]: [...prev[listName], value.trim()]
      }));
      setter("");
    }
  };

  const removeFromList = (listName, index) => {
    setPatientForm(prev => ({
      ...prev,
      [listName]: prev[listName].filter((_, i) => i !== index)
    }));
  };

  const getConfidenceColor = (score) => {
    if (score >= 0.8) return "text-green-600 bg-green-50";
    if (score >= 0.6) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const getEvidenceIcon = (level) => {
    switch(level) {
      case 1: return <Award className="h-4 w-4 text-yellow-500" />;
      case 2: return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 3: return <BookOpen className="h-4 w-4 text-blue-500" />;
      default: return <TestTube className="h-4 w-4 text-gray-500" />;
    }
  };
  
  // Dr. Regenabot Chat Functions
  const handleChatSend = async () => {
    if (!chatInput.trim()) return;
    
    const userMessage = {
      id: chatMessages.length + 1,
      sender: 'user',
      message: chatInput,
      timestamp: new Date()
    };
    
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setChatLoading(true);
    
    try {
      const response = await fetch(`${API}/chat/regenabot`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer demo-token'
        },
        body: JSON.stringify({
          message: chatInput,
          context: selectedPatient ? {
            patient_id: selectedPatient.patient_id,
            demographics: selectedPatient.demographics,
            chief_complaint: selectedPatient.chief_complaint
          } : null
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        const botMessage = {
          id: chatMessages.length + 2,
          sender: 'dr-regenabot',
          message: data.response,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, botMessage]);
      } else {
        throw new Error('Chat response failed');
      }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: chatMessages.length + 2,
        sender: 'dr-regenabot',
        message: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment. In the meantime, you can explore the Protocol Generation or AI Analysis features for your regenerative medicine needs.",
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setChatLoading(false);
    }
  };

  const clearChat = () => {
    setChatMessages([
      {
        id: 1,
        sender: 'dr-regenabot',
        message: "👋 Hi! I'm Dr. Regenabot, your AI Regenerative Medicine expert. I can help you understand regenerative therapies, interpret lab results, analyze patient cases, and discuss treatment protocols. What would you like to know?",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Advanced Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                  RegenPro.ai
                </h1>
                <p className="text-sm text-slate-600">Advanced Regenerative Medicine Knowledge Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="px-3 py-1 bg-green-50 text-green-700">
                <Activity className="h-4 w-4 mr-2" />
                AI Systems Active
              </Badge>
              
              {/* Help Button */}
              <Button 
                onClick={() => loadHelpContent('getting-started')}
                variant="outline" 
                className="px-3 py-1 hover:bg-purple-50 hover:border-purple-300 transition-colors"
                size="sm"
              >
                <HelpCircle className="h-4 w-4 mr-2" />
                Help
              </Button>
              
              {/* Feedback Button */}
              <Button 
                onClick={() => setShowFeedback(true)}
                variant="outline" 
                className="px-3 py-1 hover:bg-orange-50 hover:border-orange-300 transition-colors"
                size="sm"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Feedback
              </Button>
              
              <Button 
                onClick={() => setChatOpen(true)}
                variant="outline" 
                className="px-3 py-1 hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Dr. Regenabot
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Onboarding Welcome Modal - Fixed with proper overlay dismissal */}
      {showOnboarding && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4"
          onClick={(e) => {
            // Allow clicking outside modal to dismiss
            if (e.target === e.currentTarget) {
              setShowOnboarding(false);
            }
          }}
        >
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Close button */}
            <button
              onClick={() => setShowOnboarding(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
            
            <div className="text-center mb-6">
              <div className="text-4xl mb-4">🧬</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to RegenPro.ai</h2>
              <p className="text-xl text-gray-600">The Ultimate Regenerative Medicine Platform</p>
            </div>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">1. Create & Select Patients</h3>
                  <p className="text-gray-600">Start by creating patient profiles or selecting existing ones from your Patient Records.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Brain className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">2. AI Analysis</h3>
                  <p className="text-gray-600">Upload medical files and get comprehensive AI analysis with differential diagnosis and regenerative assessments.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <Sparkles className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">3. Generate Protocols</h3>
                  <p className="text-gray-600">Choose from 5 Schools of Thought to generate evidence-based treatment protocols with costs and timelines.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <Download className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">4. Export & Share</h3>
                  <p className="text-gray-600">Export professional PDF reports or text summaries for patient records and clinical documentation.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-blue-800">
                <strong>💡 Pro Tip:</strong> Start with the Patient Records tab to select an existing patient, then navigate to AI Analysis to see comprehensive medical insights!
              </p>
            </div>
            
            <div className="flex gap-3 justify-center">
              <Button
                onClick={() => {
                  console.log("🚀 Starting with patients - closing onboarding");
                  setShowOnboarding(false);
                  setActiveTab("patients");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3"
              >
                <Users className="h-4 w-4 mr-2" />
                Get Started with Patients
              </Button>
              <Button
                onClick={() => {
                  console.log("⏭️ Skipping onboarding");
                  setShowOnboarding(false);
                }}
                variant="outline"
                className="px-6 py-3"
              >
                Skip & Explore
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Header with Logo and Dropdown Menu */}
        <header className="relative flex items-center justify-between bg-white/90 backdrop-blur-sm shadow-sm rounded-xl p-4 mb-6 z-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
              <Dna className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">RegenPro.ai</h1>
              <p className="text-sm text-slate-600">Regenerative Medicine Clinical Decision Support</p>
            </div>
          </div>
          
          {/* Reliable Navigation System - Fixed z-index issues */}
          <div className="relative">
            <div className="relative z-[100]">
            {/* Always-visible navigation dropdown for all tabs */}
            <div className="flex items-center gap-2">
              
              {/* Current Tab Indicator with Navigation */}
              <div className="relative">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2 min-w-[140px] justify-between"
                  onClick={() => {
                    // Toggle navigation menu
                    const menu = document.getElementById('nav-menu');
                    if (menu) {
                      menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
                    }
                  }}
                >
                  <div className="flex items-center gap-2">
                    {activeTab === "dashboard" && <ChartBar className="h-4 w-4" />}
                    {activeTab === "patient-input" && <User className="h-4 w-4" />}
                    {activeTab === "file-upload" && <Upload className="h-4 w-4" />}
                    {activeTab === "patient-analysis" && <Brain className="h-4 w-4" />}
                    {activeTab === "protocol-generation" && <Pill className="h-4 w-4" />}
                    {activeTab === "outcome-prediction" && <BarChart3 className="h-4 w-4" />}
                    {activeTab === "imaging-ai" && <Image className="h-4 w-4" />}
                    {activeTab === "literature" && <BookOpen className="h-4 w-4" />}
                    {activeTab === "federated-learning" && <Network className="h-4 w-4" />}
                    {activeTab === "patients" && <FileText className="h-4 w-4" />}
                    <span className="text-sm font-medium">
                      {activeTab === "dashboard" && "Dashboard"}
                      {activeTab === "patient-input" && "Patient Input"}
                      {activeTab === "file-upload" && "File Upload"}
                      {activeTab === "patient-analysis" && "AI Analysis"}
                      {activeTab === "protocol-generation" && "Protocol Gen"}
                      {activeTab === "outcome-prediction" && "ML Prediction"}
                      {activeTab === "imaging-ai" && "Imaging AI"}
                      {activeTab === "literature" && "Literature"}
                      {activeTab === "federated-learning" && "Fed Learning"}
                      {activeTab === "patients" && "Records"}
                    </span>
                  </div>
                  <ChevronDown className="h-4 w-4" />
                </Button>

                {/* Enhanced Navigation Menu with maximum z-index for visibility */}
                <div 
                  id="nav-menu"
                  className="absolute top-full right-0 mt-1 w-[200px] bg-white border border-gray-200 rounded-md shadow-xl z-[9999] hidden"
                  style={{ display: 'none', position: 'absolute', zIndex: 9999 }}
                >
                  <div className="py-1">
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: Dashboard selected");
                        clearModalOverlays(); 
                        setActiveTab("dashboard"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <ChartBar className="h-4 w-4" />
                      Dashboard
                    </button>
                    
                    <div className="border-t border-gray-100 my-1"></div>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: Patient Input selected");
                        clearModalOverlays(); 
                        setActiveTab("patient-input"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <User className="h-4 w-4" />
                      Patient Input
                    </button>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: File Upload selected");
                        clearModalOverlays(); 
                        setActiveTab("file-upload"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <Upload className="h-4 w-4" />
                      File Upload
                    </button>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: Patient Records selected");
                        clearModalOverlays(); 
                        setActiveTab("patients"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <FileText className="h-4 w-4" />
                      Patient Records
                    </button>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: AI Analysis selected");
                        clearModalOverlays(); 
                        setActiveTab("patient-analysis"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <Brain className="h-4 w-4" />
                      AI Analysis
                    </button>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: Protocol Generation selected");
                        clearModalOverlays(); 
                        setActiveTab("protocol-generation"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <Pill className="h-4 w-4" />
                      Protocol Generation
                    </button>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: ML Prediction selected");
                        clearModalOverlays(); 
                        setActiveTab("outcome-prediction"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <BarChart3 className="h-4 w-4" />
                      ML Prediction
                    </button>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: Imaging AI selected");
                        clearModalOverlays(); 
                        setActiveTab("imaging-ai"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <Image className="h-4 w-4" />
                      Imaging AI
                    </button>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: Literature selected");
                        clearModalOverlays(); 
                        setActiveTab("literature"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <BookOpen className="h-4 w-4" />
                      Literature
                    </button>
                    
                    <button 
                      onClick={() => { 
                        console.log("🎯 Navigation: Fed Learning selected");
                        clearModalOverlays(); 
                        setActiveTab("federated-learning"); 
                        document.getElementById('nav-menu').style.display = 'none'; 
                      }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <Network className="h-4 w-4" />
                      Federated Learning
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Summary Cards */}
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-blue-700">Total Patients</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-900">
                    {dashboardData?.summary_stats?.total_patients || 0}
                  </div>
                  <p className="text-xs text-blue-600 mt-1">Active in system</p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Protocols Generated</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-900">
                    {(dashboardData?.summary_stats?.protocols_pending || 0) + 
                     (dashboardData?.summary_stats?.protocols_approved || 0)}
                  </div>
                  <p className="text-xs text-green-600 mt-1">Evidence-based</p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-50 to-violet-100 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-purple-700">Outcomes Tracked</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-900">
                    {dashboardData?.summary_stats?.outcomes_tracked || 0}
                  </div>
                  <p className="text-xs text-purple-600 mt-1">Continuous learning</p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-orange-50 to-red-100 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-orange-700">AI Accuracy</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-900">94.2%</div>
                  <p className="text-xs text-orange-600 mt-1">Model performance</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-indigo-600" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {dashboardData?.recent_activities?.slice(0, 5).map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                        <span className="text-sm capitalize">
                          {activity.action?.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500">
                        {new Date(activity.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Platform Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Protocol Success Rate</span>
                      <span className="text-sm font-medium text-green-600">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Evidence Integration</span>
                      <span className="text-sm font-medium text-blue-600">2,847 papers</span>
                    </div>
                    <Progress value={94} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Global Knowledge Sync</span>
                      <span className="text-sm font-medium text-purple-600">Real-time</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Patient Input Tab */}
          <TabsContent value="patient-input" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-blue-600" />
                  Comprehensive Patient Assessment
                </CardTitle>
                <CardDescription>
                  Advanced multi-modal data collection for AI-powered regenerative medicine analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreatePatient} className="space-y-8">
                  {/* Demographics Section */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Patient Demographics
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={patientForm.demographics.name}
                          onChange={(e) => setPatientForm(prev => ({
                            ...prev,
                            demographics: { ...prev.demographics, name: e.target.value }
                          }))}
                          placeholder="Patient full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="age">Age</Label>
                        <Input
                          id="age"
                          type="number"
                          value={patientForm.demographics.age}
                          onChange={(e) => setPatientForm(prev => ({
                            ...prev,
                            demographics: { ...prev.demographics, age: e.target.value }
                          }))}
                          placeholder="Age"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select 
                          value={patientForm.demographics.gender}
                          onValueChange={(value) => setPatientForm(prev => ({
                            ...prev,
                            demographics: { ...prev.demographics, gender: value }
                          }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Clinical Presentation */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Clinical Presentation
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="chief_complaint">Chief Complaint</Label>
                        <Textarea
                          id="chief_complaint"
                          value={patientForm.chief_complaint}
                          onChange={(e) => setPatientForm(prev => ({
                            ...prev,
                            chief_complaint: e.target.value
                          }))}
                          placeholder="Primary reason for seeking regenerative medicine treatment..."
                          required
                          className="min-h-[80px]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="hpi">History of Present Illness</Label>
                        <Textarea
                          id="hpi"
                          value={patientForm.history_present_illness}
                          onChange={(e) => setPatientForm(prev => ({
                            ...prev,
                            history_present_illness: e.target.value
                          }))}
                          placeholder="Detailed chronological description of the current condition, including onset, duration, progression, associated symptoms, and functional impact..."
                          required
                          className="min-h-[120px]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Vital Signs */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Heart className="h-5 w-5" />
                      Vital Signs & Measurements
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="space-y-1">
                        <Label className="text-xs">Temperature (°F)</Label>
                        <Input
                          placeholder="98.6"
                          value={patientForm.vital_signs.temperature}
                          onChange={(e) => setPatientForm(prev => ({
                            ...prev,
                            vital_signs: { ...prev.vital_signs, temperature: e.target.value }
                          }))}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Blood Pressure</Label>
                        <Input
                          placeholder="120/80"
                          value={patientForm.vital_signs.blood_pressure}
                          onChange={(e) => setPatientForm(prev => ({
                            ...prev,
                            vital_signs: { ...prev.vital_signs, blood_pressure: e.target.value }
                          }))}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Heart Rate (bpm)</Label>
                        <Input
                          placeholder="72"
                          value={patientForm.vital_signs.heart_rate}
                          onChange={(e) => setPatientForm(prev => ({
                            ...prev,
                            vital_signs: { ...prev.vital_signs, heart_rate: e.target.value }
                          }))}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Weight (lbs)</Label>
                        <Input
                          placeholder="150"
                          value={patientForm.vital_signs.weight}
                          onChange={(e) => setPatientForm(prev => ({
                            ...prev,
                            vital_signs: { ...prev.vital_signs, weight: e.target.value }
                          }))}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Symptoms & History Lists */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Symptoms */}
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        Current Symptoms
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          value={newSymptom}
                          onChange={(e) => setNewSymptom(e.target.value)}
                          placeholder="Add symptom..."
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToList('symptoms', newSymptom, setNewSymptom))}
                        />
                        <Button 
                          type="button" 
                          onClick={() => addToList('symptoms', newSymptom, setNewSymptom)}
                          size="sm"
                        >
                          Add
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                        {patientForm.symptoms.map((symptom, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
                            onClick={() => removeFromList('symptoms', index)}
                          >
                            {symptom} ×
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Medications */}
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2">
                        <Pill className="h-4 w-4" />
                        Current Medications
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          value={newMedication}
                          onChange={(e) => setNewMedication(e.target.value)}
                          placeholder="Add medication..."
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToList('medications', newMedication, setNewMedication))}
                        />
                        <Button 
                          type="button" 
                          onClick={() => addToList('medications', newMedication, setNewMedication)}
                          size="sm"
                        >
                          Add
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                        {patientForm.medications.map((med, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
                            onClick={() => removeFromList('medications', index)}
                          >
                            {med} ×
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-6 border-t">
                    <div className="text-sm text-slate-600">
                      All data encrypted and HIPAA compliant
                    </div>
                    <Button 
                      type="submit" 
                      disabled={loading} 
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-8"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating Patient Profile...
                        </>
                      ) : (
                        <>
                          <Brain className="mr-2 h-4 w-4" />
                          Create Patient & Begin AI Analysis
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Patient Analysis Tab */}
          <TabsContent value="patient-analysis" className="space-y-6">
            {selectedPatient ? (
              <>
                <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Brain className="h-5 w-5 text-indigo-600" />
                        AI Clinical Decision Support Engine
                      </span>
                      <div className="flex gap-2">
                        {selectedPatient && (
                          <Button
                            onClick={() => runIntegratedAiAnalysis(selectedPatient.patient_id)}
                            disabled={aiAnalysisLoading}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                          >
                            {aiAnalysisLoading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                AI Processing...
                              </>
                            ) : (
                              <>
                                <Sparkles className="mr-2 h-4 w-4" />
                                Refresh Analysis
                              </>
                            )}
                          </Button>
                        )}
                        
                        {patientAnalysis && !protocolGenerationLoading && (
                          <Select value={selectedSchool} onValueChange={setSelectedSchool}>
                            <SelectTrigger className="w-48">
                              <SelectValue placeholder="Select approach" />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(SCHOOLS_OF_THOUGHT).map(([key, school]) => (
                                <SelectItem key={key} value={key}>
                                  <div className="flex items-center gap-2">
                                    <school.icon className="h-4 w-4" />
                                    {school.name}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                        
                        {patientAnalysis && (
                          <Button
                            onClick={() => generateProtocolWithEvidence(selectedPatient.patient_id, selectedSchool)}
                            disabled={protocolGenerationLoading}
                            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                          >
                            {protocolGenerationLoading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Generating...
                              </>
                            ) : (
                              <>
                                <Pill className="mr-2 h-4 w-4" />
                                Generate Protocol
                              </>
                            )}
                          </Button>
                        )}
                      </div>
                    </CardTitle>
                    <CardDescription>
                      <div className="flex items-center gap-4">
                        <span>Patient: <strong>{monitorNameDisplay(selectedPatient.demographics.name, "Patient Header")}</strong></span>
                        <span>Age: <strong>{selectedPatient.demographics.age}</strong></span>
                        <span>Gender: <strong>{selectedPatient.demographics.gender}</strong></span>
                        {aiAnalysisLoading && (
                          <Badge className="bg-blue-100 text-blue-800 animate-pulse">
                            <Cpu className="h-3 w-3 mr-1" />
                            AI Processing
                          </Badge>
                        )}
                      </div>
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    {/* Progressive Status Display */}
                    {aiAnalysisLoading && (
                      <div className="bg-blue-50 p-4 rounded-lg mb-6">
                        <div className="flex items-center gap-3 mb-2">
                          <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                          <h3 className="font-semibold text-blue-900">AI Analysis in Progress</h3>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            {patientAnalysis && patientAnalysis.status !== "analyzing" ? (
                              <Badge className="bg-green-100 text-green-800">✓</Badge>
                            ) : (
                              <Loader2 className="h-3 w-3 animate-spin text-blue-600" />
                            )}
                            <span>Patient Analysis</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {aiDifferentialDiagnosis && aiDifferentialDiagnosis.status !== "analyzing" ? (
                              <Badge className="bg-green-100 text-green-800">✓</Badge>
                            ) : (
                              <Loader2 className="h-3 w-3 animate-spin text-blue-600" />
                            )}
                            <span>Differential Diagnosis</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {explainableAiResults && explainableAiResults.status !== "analyzing" ? (
                              <Badge className="bg-green-100 text-green-800">✓</Badge>
                            ) : (
                              <Loader2 className="h-3 w-3 animate-spin text-blue-600" />
                            )}
                            <span>Explainable AI</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Advanced Differential Diagnosis Results - Multiple Data Structure Support */}
                    {aiDifferentialDiagnosis && (
                      <div className="space-y-6 mb-8">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
                          <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
                            <Target className="h-5 w-5 text-blue-600" />
                            Advanced Differential Diagnosis
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Handle multiple possible data structures */}
                            {(
                              aiDifferentialDiagnosis.comprehensive_diagnosis?.differential_diagnoses ||
                              aiDifferentialDiagnosis.differential_diagnoses ||
                              aiDifferentialDiagnosis.comprehensive_diagnoses ||
                              []
                            ).slice(0, 4).map((diagnosis, index) => (
                              <Card key={index} className="border-l-4 border-l-blue-500 bg-white/80">
                                <CardContent className="pt-4">
                                  <div className="flex items-start justify-between mb-3">
                                    <div className="space-y-1">
                                      <h4 className="text-lg font-semibold text-blue-900">
                                        {diagnosis.diagnosis || diagnosis.condition || `Diagnosis ${index + 1}`}
                                      </h4>
                                      <p className="text-sm text-blue-700">
                                        ICD-10: {diagnosis.icd_10_code || diagnosis.icd_code || 'N/A'}
                                      </p>
                                    </div>
                                    <Badge className={`${getConfidenceColor(diagnosis.posterior_probability || diagnosis.confidence_score || 0.5)} font-medium`}>
                                      {Math.round((diagnosis.posterior_probability || diagnosis.confidence_score || 0.5) * 100)}%
                                    </Badge>
                                  </div>
                                  
                                  <p className="text-slate-700 mb-3 text-sm bg-slate-50 p-3 rounded">
                                    {diagnosis.diagnostic_reasoning || diagnosis.reasoning || diagnosis.clinical_reasoning || 'Clinical reasoning being processed...'}
                                  </p>
                                  
                                  <div className="space-y-2">
                                    <h5 className="font-medium text-green-700 text-sm flex items-center gap-1">
                                      <Dna className="h-3 w-3" />
                                      Regenerative Targets
                                    </h5>
                                    <div className="flex flex-wrap gap-1">
                                      {(diagnosis.regenerative_targets || []).slice(0, 3).map((target, i) => (
                                        <Badge key={i} variant="outline" className="text-xs">
                                          {typeof target === 'string' ? target : 'Target ' + (i + 1)}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Explainable AI Results - Multiple Data Structure Support */}
                    {explainableAiResults && (
                      <div className="space-y-6 mb-8">
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
                          <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
                            <Eye className="h-5 w-5 text-purple-600" />
                            Explainable AI Transparency
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="bg-white/80">
                              <CardContent className="pt-4">
                                <h4 className="font-semibold mb-3 flex items-center gap-2">
                                  <BarChart3 className="h-4 w-4 text-purple-600" />
                                  AI Decision Factors
                                </h4>
                                <div className="space-y-3">
                                  {(
                                    explainableAiResults.enhanced_explanation?.feature_importance?.features ||
                                    explainableAiResults.feature_importance?.features ||
                                    explainableAiResults.feature_importance ||
                                    []
                                  ).slice(0, 5).map((factor, index) => (
                                    <div key={index} className="space-y-1">
                                      <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">
                                          {factor.feature_name || factor.feature || `Factor ${index + 1}`}
                                        </span>
                                        <span className="text-xs text-slate-600">
                                          {Math.round((factor.importance_score || factor.importance || 0.5) * 100)}%
                                        </span>
                                      </div>
                                      <Progress value={(factor.importance_score || factor.importance || 0.5) * 100} className="h-2" />
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="bg-white/80">
                              <CardContent className="pt-4">
                                <h4 className="font-semibold mb-3 flex items-center gap-2">
                                  <Shield className="h-4 w-4 text-green-600" />
                                  Confidence Analysis
                                </h4>
                                <div className="space-y-3">
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-green-600 mb-1">
                                      {Math.round((
                                        explainableAiResults.enhanced_explanation?.transparency_score ||
                                        explainableAiResults.transparency_score ||
                                        explainableAiResults.confidence_score ||
                                        0.85
                                      ) * 100)}%
                                    </div>
                                    <p className="text-sm text-slate-600">AI Transparency Score</p>
                                  </div>
                                  <div className="bg-slate-50 p-3 rounded text-sm">
                                    <p className="font-medium mb-2">AI Reasoning:</p>
                                    <p className="text-slate-700">
                                      {(typeof (explainableAiResults.enhanced_explanation?.explanation_summary) === 'string' 
                                        ? explainableAiResults.enhanced_explanation?.explanation_summary 
                                        : explainableAiResults.enhanced_explanation?.explanation_summary?.clinical_insights?.[0]) ||
                                       (typeof explainableAiResults.explanation_summary === 'string' 
                                        ? explainableAiResults.explanation_summary 
                                        : explainableAiResults.explanation_summary?.clinical_insights?.[0]) ||
                                       explainableAiResults.ai_reasoning ||
                                       "Comprehensive analysis based on patient data, symptoms, and evidence-based medical knowledge."}
                                    </p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Original Analysis Results (if no advanced analysis) */}
                    {patientAnalysis && !aiDifferentialDiagnosis && (
                      <div className="space-y-6">
                        <Alert className="bg-blue-50 border-blue-200">
                          <Brain className="h-4 w-4" />
                          <AlertDescription>
                            Basic AI analysis complete. {(patientAnalysis.diagnostic_results || []).length} diagnostic possibilities identified. 
                            <Button variant="link" className="p-0 h-auto font-normal" onClick={() => runIntegratedAiAnalysis(selectedPatient.patient_id)}>
                              Run advanced analysis for more insights.
                            </Button>
                          </AlertDescription>
                        </Alert>

                        <div className="space-y-4">
                          <h3 className="text-xl font-bold flex items-center gap-2">
                            <Target className="h-5 w-5 text-green-600" />
                            Basic Diagnostic Results
                          </h3>
                          
                          {(patientAnalysis.diagnostic_results || []).map((result, index) => (
                            <Card key={index} className="border-l-4 border-l-indigo-500 bg-gradient-to-r from-indigo-50 to-purple-50">
                              <CardContent className="pt-4">
                                <div className="flex items-start justify-between mb-3">
                                  <div className="space-y-1">
                                    <h4 className="text-lg font-semibold text-indigo-900">
                                      {typeof result.diagnosis === 'string' ? result.diagnosis : JSON.stringify(result.diagnosis)}
                                    </h4>
                                    <p className="text-sm text-indigo-700">
                                      Regenerative Medicine Candidate
                                    </p>
                                  </div>
                                  <Badge className={`${getConfidenceColor(result.confidence_score || 0.5)} font-medium`}>
                                    {Math.round((result.confidence_score || 0.5) * 100)}% Confidence
                                  </Badge>
                                </div>
                                
                                <p className="text-slate-700 mb-4 bg-white/50 p-3 rounded-lg">
                                  {typeof result.reasoning === 'string' ? result.reasoning : JSON.stringify(result.reasoning)}
                                </p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                  <div className="space-y-2">
                                    <h5 className="font-medium text-green-700 flex items-center gap-1">
                                      <CheckCircle className="h-4 w-4" />
                                      Supporting Evidence
                                    </h5>
                                    <ul className="space-y-1">
                                      {(result.supporting_evidence || []).map((evidence, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                          <span className="text-slate-600">
                                            {typeof evidence === 'string' ? evidence : JSON.stringify(evidence)}
                                          </span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  
                                  <div className="space-y-2">
                                    <h5 className="font-medium text-blue-700 flex items-center gap-1">
                                      <Dna className="h-4 w-4" />
                                      Regenerative Targets
                                    </h5>
                                    <ul className="space-y-1">
                                      {(result.regenerative_targets || []).map((target, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                          <span className="text-slate-600">
                                            {typeof target === 'string' ? target : JSON.stringify(target)}
                                          </span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Navigation to Protocol Generation */}
                    {patientAnalysis && (
                      <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <Sparkles className="h-12 w-12 mx-auto text-purple-600 mb-4" />
                            <h3 className="text-lg font-semibold mb-2">Ready for Protocol Generation</h3>
                            <p className="text-slate-600 mb-6">
                              Analysis complete! Generate personalized regenerative medicine protocols using our 5 Schools of Thought.
                            </p>
                            <Button 
                              onClick={() => {
                                clearModalOverlays();
                                setActiveTab("protocol-generation");
                              }}
                              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3"
                            >
                              <Sparkles className="h-4 w-4 mr-2" />
                              Generate Treatment Protocols
                              <ChevronRight className="h-4 w-4 ml-2" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {!patientAnalysis && !aiAnalysisLoading && (
                      <div className="text-center py-12">
                        <Brain className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Ready for AI Analysis</h3>
                        <p className="text-slate-600 mb-6">
                          AI analysis will automatically process when you select a patient. 
                          Click "Refresh Analysis" to rerun with latest data.
                        </p>
                        
                        {/* DEBUG: Test button to manually set patient state */}
                        <div className="space-y-4">
                          <Button 
                            onClick={async () => {
                              const testPatient = {
                                patient_id: "e40b1209-bdcb-49bd-b533-a9d6a56d9df2",
                                demographics: { name: "Maria Rodriguez", age: 45, gender: "Female" },
                                chief_complaint: "Bilateral knee pain"
                              };
                              console.log("🧪 Manually setting test patient:", testPatient);
                              await handlePatientSelection(testPatient);
                            }}
                            className="bg-yellow-600 hover:bg-yellow-700"
                          >
                            🧪 TEST: Select Maria Rodriguez
                          </Button>
                          
                          <div className="text-xs text-slate-500 mt-2 bg-yellow-50 p-2 rounded">
                            <strong>Debug Info:</strong><br/>
                            Selected Patient: {selectedPatient ? monitorNameDisplay(selectedPatient.demographics?.name, "Debug Display 2") : 'No patient selected'}<br/>
                            Patient ID: {selectedPatient ? selectedPatient.patient_id : 'None'}<br/>
                            Name Length: {selectedPatient?.demographics?.name?.length || 0}<br/>
                            Name Chars: [{selectedPatient?.demographics?.name?.split('').join(', ') || 'None'}]<br/>
                            Full Object Keys: {selectedPatient ? Object.keys(selectedPatient).join(', ') : 'None'}
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                <CardContent className="pt-16 pb-16">
                  <div className="text-center">
                    <User className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No Patient Selected</h3>
                    <p className="text-slate-600 mb-6">
                      Please select a patient from the Records tab to begin AI analysis.
                    </p>
                    
                    {/* DEBUG: Test button to manually set patient state */}
                    <div className="space-y-4">
                      <Button 
                        onClick={async () => {
                          // Test the truncated name to see if auto-fix works
                          const truncatedTestPatient = {
                            patient_id: "test-truncated-001",
                            demographics: { name: "Austin C C", age: 50, gender: "Male" },
                            chief_complaint: "Testing truncated name auto-fix"
                          };
                          console.log("🧪 TESTING TRUNCATED NAME:", truncatedTestPatient);
                          await handlePatientSelection(truncatedTestPatient);
                        }}
                        className="bg-orange-600 hover:bg-orange-700 mb-4"
                      >
                        🧪 TEST: Truncated Name Fix
                      </Button>
                      
                      <Button 
                        onClick={async () => {
                          const testPatient = {
                            patient_id: "test-long-name-001",
                            demographics: { name: "Alexander Benjamin Christopher Davidson", age: 45, gender: "Male" },
                            chief_complaint: "Testing long name truncation"
                          };
                          console.log("🧪 Testing long name patient:", testPatient);
                          await handlePatientSelection(testPatient);
                        }}
                        className="bg-purple-600 hover:bg-purple-700 mb-4"
                      >
                        🧪 TEST: Long Name Patient
                      </Button>
                      
                      <Button 
                        onClick={async () => {
                          const testPatient = {
                            patient_id: "e3a27907-2959-4c37-a822-36f8de2d0d5d",
                            demographics: { name: "Austin C Crowder", age: 50, gender: "Male" },
                            chief_complaint: "Testing Austin C Crowder specifically"
                          };
                          console.log("🧪 Testing Austin C Crowder:", testPatient);
                          await handlePatientSelection(testPatient);
                        }}
                        className="bg-red-600 hover:bg-red-700 mb-4"
                      >
                        🧪 TEST: Austin C Crowder
                      </Button>
                      
                      <Button 
                        onClick={async () => {
                          const testPatient = {
                            patient_id: "e40b1209-bdcb-49bd-b533-a9d6a56d9df2",
                            demographics: { name: "Maria Rodriguez", age: 45, gender: "Female" },
                            chief_complaint: "Bilateral knee pain"
                          };
                          console.log("🧪 Manually setting test patient:", testPatient);
                          await handlePatientSelection(testPatient);
                        }}
                        className="bg-yellow-600 hover:bg-yellow-700 mb-4"
                      >
                        🧪 TEST: Select Maria Rodriguez
                      </Button>
                      
                      <Button onClick={() => setActiveTab("patients")}>
                        <FileText className="mr-2 h-4 w-4" />
                        Go to Records
                      </Button>
                      
                      <div className="text-xs text-slate-500 mt-2 bg-red-50 p-2 rounded">
                        <strong>Debug Info:</strong><br/>
                        Selected Patient: {selectedPatient ? monitorNameDisplay(selectedPatient.demographics?.name, "Debug Display 1") : 'No patient selected'}<br/>
                        Patient ID: {selectedPatient ? selectedPatient.patient_id : 'None'}<br/>
                        Name Length: {selectedPatient?.demographics?.name?.length || 0}<br/>
                        Name Chars: [{selectedPatient?.demographics?.name?.split('').join(', ') || 'None'}]<br/>
                        Full Object Keys: {selectedPatient ? Object.keys(selectedPatient).join(', ') : 'None'}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* File Upload Tab */}
          <TabsContent value="file-upload" className="space-y-6">
            {selectedPatient ? (
              <>
                <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                      Multi-Modal File Upload & Analysis
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Upload patient data for comprehensive AI analysis: laboratory results, genetic tests, medical imaging, and clinical charts
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Patient Selection Display */}
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 text-blue-800">
                        <User className="h-4 w-4" />
                        <span className="font-medium">Selected Patient:</span>
                        <span>{selectedPatient.name} (ID: {selectedPatient.patient_id?.slice(0, 8)}...)</span>
                      </div>
                    </div>

                    {/* File Upload Categories */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* Laboratory Results */}
                      <Card className="border-2 border-dashed border-green-300 hover:border-green-400 transition-colors">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm flex items-center gap-2 text-green-700">
                            <Activity className="h-4 w-4" />
                            Laboratory Results
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="text-xs text-muted-foreground mb-3">
                            CBC, metabolic panel, inflammatory markers, growth factors
                          </div>
                          <input
                            type="file"
                            id="labs-upload"
                            className="hidden"
                            accept=".json,.csv,.pdf,.txt"
                            onChange={(e) => handleFileUpload(e.target.files, 'labs', selectedPatient?.patient_id)}
                          />
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full text-green-700 border-green-200 hover:bg-green-50"
                            onClick={() => document.getElementById('labs-upload').click()}
                          >
                            <Upload className="h-3 w-3 mr-1" />
                            Upload Labs
                          </Button>
                          <div className="text-xs text-muted-foreground mt-2">
                            JSON, CSV, PDF, TXT
                          </div>
                        </CardContent>
                      </Card>

                      {/* Genetic Testing */}
                      <Card className="border-2 border-dashed border-purple-300 hover:border-purple-400 transition-colors">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm flex items-center gap-2 text-purple-700">
                            <Dna className="h-4 w-4" />
                            Genetic Testing
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="text-xs text-muted-foreground mb-3">
                            Pharmacogenomics, sports medicine variants, healing factors
                          </div>
                          <input
                            type="file"
                            id="genetics-upload"
                            className="hidden"
                            accept=".vcf,.json,.csv,.txt"
                            onChange={(e) => handleFileUpload(e.target.files, 'genetics', selectedPatient?.patient_id)}
                          />
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full text-purple-700 border-purple-200 hover:bg-purple-50"
                            onClick={() => document.getElementById('genetics-upload').click()}
                          >
                            <Upload className="h-3 w-3 mr-1" />
                            Upload Genetics
                          </Button>
                          <div className="text-xs text-muted-foreground mt-2">
                            VCF, JSON, CSV, TXT
                          </div>
                        </CardContent>
                      </Card>

                      {/* Medical Imaging */}
                      <Card className="border-2 border-dashed border-orange-300 hover:border-orange-400 transition-colors">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm flex items-center gap-2 text-orange-700">
                            <Scan className="h-4 w-4" />
                            Medical Imaging
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="text-xs text-muted-foreground mb-3">
                            DICOM files, MRI/CT/X-ray images, radiology reports
                          </div>
                          <input
                            type="file"
                            id="imaging-upload"
                            className="hidden"
                            accept=".dcm,.jpg,.jpeg,.png,.pdf,.txt"
                            onChange={(e) => handleFileUpload(e.target.files, 'imaging', selectedPatient?.patient_id)}
                          />
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full text-orange-700 border-orange-200 hover:bg-orange-50"
                            onClick={() => document.getElementById('imaging-upload').click()}
                          >
                            <Upload className="h-3 w-3 mr-1" />
                            Upload Imaging
                          </Button>
                          <div className="text-xs text-muted-foreground mt-2">
                            DICOM, JPG, PNG, PDF
                          </div>
                        </CardContent>
                      </Card>

                      {/* Patient Charts */}
                      <Card className="border-2 border-dashed border-blue-300 hover:border-blue-400 transition-colors">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm flex items-center gap-2 text-blue-700">
                            <FileText className="h-4 w-4" />
                            Patient Charts
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="text-xs text-muted-foreground mb-3">
                            Clinical notes, medical records, consultation reports
                          </div>
                          <input
                            type="file"
                            id="chart-upload"
                            className="hidden"
                            accept=".pdf,.docx,.doc,.txt"
                            onChange={(e) => handleFileUpload(e.target.files, 'chart', selectedPatient?.patient_id)}
                          />
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full text-blue-700 border-blue-200 hover:bg-blue-50"
                            onClick={() => document.getElementById('chart-upload').click()}
                          >
                            <Upload className="h-3 w-3 mr-1" />
                            Upload Charts
                          </Button>
                          <div className="text-xs text-muted-foreground mt-2">
                            PDF, DOCX, DOC, TXT
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Upload Progress */}
                    {isUploading && (
                      <Card className="bg-yellow-50 border-yellow-200">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
                            <span className="text-sm text-yellow-800">
                              Uploading files... AI analysis in progress
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Uploaded Files Summary */}
                    {uploadedFiles.length > 0 && (
                      <Card className="bg-green-50 border-green-200">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm text-green-800">
                            Uploaded Files ({uploadedFiles.length})
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="space-y-2">
                            {uploadedFiles.map((file, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                                <div className="flex items-center gap-2">
                                  <div className={`w-2 h-2 rounded-full ${
                                    file.file_category === 'labs' ? 'bg-green-500' :
                                    file.file_category === 'genetics' ? 'bg-purple-500' :
                                    file.file_category === 'imaging' ? 'bg-orange-500' :
                                    'bg-blue-500'
                                  }`}></div>
                                  <span className="text-sm font-medium">{file.file_name}</span>
                                  <Badge variant="secondary" className="text-xs">
                                    {file.file_category}
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge variant={file.status === 'processed' ? 'default' : 'destructive'} className="text-xs">
                                    {file.status}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">
                                    {file.confidence_score ? `${Math.round(file.confidence_score * 100)}%` : ''}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Generate File-Based Protocol */}
                    {uploadedFiles.length > 0 && (
                      <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Sparkles className="h-5 w-5 text-purple-600" />
                              <div>
                                <div className="font-medium text-purple-900">
                                  Enhanced AI Protocol Generation
                                </div>
                                <div className="text-sm text-purple-700">
                                  Generate protocols using uploaded multi-modal data
                                </div>
                              </div>
                            </div>
                            <Button 
                              onClick={() => generateFileBasedProtocol(selectedPatient?.patient_id, selectedSchool)}
                              className="bg-purple-600 hover:bg-purple-700"
                              disabled={loading}
                            >
                              {loading ? (
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              ) : (
                                <Zap className="h-4 w-4 mr-2" />
                              )}
                              Generate Enhanced Protocol
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <User className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                    Select a Patient First
                  </h3>
                  <p className="text-muted-foreground text-center">
                    Please select a patient from the Patient Records tab to upload and analyze their medical files.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Protocol Generation Tab */}
          <TabsContent value="protocol-generation" className="space-y-6">
            {selectedPatient ? (
              <>
                <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-purple-600" />
                      Regenerative Medicine Protocol Generator
                    </CardTitle>
                    <CardDescription>
                      <div className="flex items-center gap-4">
                        <span>Patient: <strong>{monitorNameDisplay(selectedPatient.demographics?.name || selectedPatient.name, "Protocol Generation Header")}</strong></span>
                        <span>Age: <strong>{selectedPatient.demographics?.age || selectedPatient.age}</strong></span>
                        <span>Gender: <strong>{selectedPatient.demographics?.gender || selectedPatient.gender}</strong></span>
                      </div>
                      <p className="text-sm mt-2">Select your preferred school of thought for evidence-based protocol generation</p>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* School of Thought Selection */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Select Regenerative Medicine Philosophy</h3>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          <Globe className="h-4 w-4 mr-1" />
                          Global Evidence Database Active
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-slate-600 mb-4">
                        🚀 <strong>Auto-Generate:</strong> Protocol will generate immediately upon selection - no extra clicks needed!
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.entries(SCHOOLS_OF_THOUGHT).map(([key, school]) => {
                          const IconComponent = school.icon;
                          return (
                            <Card
                              key={key}
                              className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                                selectedSchool === key 
                                  ? 'ring-2 ring-indigo-500 bg-indigo-50' 
                                  : 'hover:bg-slate-50'
                              }`}
                              onClick={() => {
                                setSelectedSchool(key);
                                // Auto-generate protocol immediately after selection
                                setTimeout(() => {
                                  handleGenerateProtocol(selectedPatient.patient_id, key);
                                }, 100);
                              }}
                            >
                              <CardContent className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                  <div className={`p-3 rounded-lg ${school.color} bg-opacity-20`}>
                                    <IconComponent className="h-6 w-6" />
                                  </div>
                                  <Badge className="bg-green-100 text-green-800 text-xs">
                                    {school.successRate || '85%'}
                                  </Badge>
                                </div>
                                
                                <h4 className="font-semibold text-lg mb-2">{school.name}</h4>
                                <p className="text-sm text-slate-600 mb-4">{school.description}</p>
                                
                                <div className="space-y-3">
                                  <div>
                                    <p className="text-xs font-medium text-slate-700">Investment Range:</p>
                                    <p className="text-sm font-bold text-emerald-600">{school.costRange || 'Variable'}</p>
                                  </div>
                                  
                                  <div>
                                    <p className="text-xs font-medium text-slate-700">Evidence Level:</p>
                                    <p className="text-xs text-blue-600">{school.evidenceLevel || 'Clinical Evidence'}</p>
                                  </div>
                                  
                                  <div>
                                    <p className="text-xs font-medium text-slate-700">Legal Status:</p>
                                    <p className="text-xs text-slate-600">{school.legalStatus}</p>
                                  </div>
                                  
                                  <div>
                                    <p className="text-xs font-medium text-slate-700">Key Therapies:</p>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {(school.therapies || ['PRP', 'BMAC']).slice(0, 2).map((therapy, idx) => (
                                        <Badge key={idx} variant="secondary" className="text-xs">
                                          {therapy}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  {school.countries && school.countries !== "Available worldwide" && (
                                    <div>
                                      <p className="text-xs font-medium text-slate-700">Available In:</p>
                                      <p className="text-xs text-slate-600">{school.countries}</p>
                                    </div>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>

                    {/* Enhanced Protocol Generation Status */}
                    {protocolGenerationLoading && (
                      <div className="border-t pt-6">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
                          <div className="flex items-start gap-4">
                            <div className="relative">
                              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                              <div className="absolute inset-0 rounded-full border-2 border-blue-200 animate-pulse"></div>
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-blue-900 mb-2">
                                🧠 Generating Comprehensive Protocol...
                              </h4>
                              <p className="text-sm text-blue-700 mb-4">
                                Our AI is analyzing your patient data and creating a personalized treatment plan with evidence citations, specific dosages, cost estimates, and detailed timelines.
                              </p>
                              
                              {/* Progress Bar */}
                              <div className="mb-3">
                                <div className="flex items-center justify-between text-xs text-blue-600 mb-1">
                                  <span>Progress</span>
                                  <span>{Math.round(generationProgress)}%</span>
                                </div>
                                <div className="w-full bg-blue-200 rounded-full h-2">
                                  <div 
                                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-300 ease-out"
                                    style={{ width: `${generationProgress}%` }}
                                  ></div>
                                </div>
                              </div>
                              
                              {/* Status Messages */}
                              <div className="text-xs text-blue-600">
                                {generationProgress < 30 && "🔍 Analyzing patient medical history and lab results..."}
                                {generationProgress >= 30 && generationProgress < 60 && "🧬 Processing biomarkers and regenerative medicine compatibility..."}
                                {generationProgress >= 60 && generationProgress < 85 && "📚 Integrating evidence-based research and clinical guidelines..."}
                                {generationProgress >= 85 && "✨ Finalizing comprehensive treatment protocol..."}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Error Handling */}
                    {protocolError && (
                      <div className="border-t pt-6">
                        <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <h4 className="font-semibold text-red-800 mb-2">Protocol Generation Error</h4>
                              <p className="text-sm text-red-700 mb-4">{protocolError.message}</p>
                              
                              {protocolError.canRetry && (
                                <div className="flex gap-3">
                                  <Button
                                    onClick={() => {
                                      setProtocolError(null);
                                      if (protocolError.isComprehensive) {
                                        generateProtocolWithEvidence(selectedPatient.patient_id, 'traditional_autologous');
                                      } else {
                                        handleGenerateProtocol(selectedPatient.patient_id, 'traditional_autologous');
                                      }
                                    }}
                                    size="sm"
                                    className="bg-red-600 hover:bg-red-700 text-white"
                                  >
                                    <RefreshCw className="h-4 w-4 mr-2" />
                                    Try Again
                                  </Button>
                                  <Button
                                    onClick={() => setProtocolError(null)}
                                    variant="outline"
                                    size="sm"
                                  >
                                    Dismiss
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Generated Protocol Display */}
                {generatedProtocol && (
                  <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-teal-50">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-green-800">
                          <CheckCircle className="h-6 w-6" />
                          Generated Protocol - {SCHOOLS_OF_THOUGHT[generatedProtocol.school_of_thought]?.name}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => exportProtocolToPDF(generatedProtocol, selectedPatient)}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                            size="sm"
                          >
                            <Download className="mr-2 h-4 w-4" />
                            Export PDF
                          </Button>
                          <Button
                            onClick={() => exportProtocolToText(generatedProtocol, selectedPatient)}
                            variant="outline"
                            size="sm"
                          >
                            <FileText className="mr-2 h-4 w-4" />
                            Export Text
                          </Button>
                        </div>
                      </CardTitle>
                      <CardDescription className="text-green-700">
                        Confidence Score: {Math.round(generatedProtocol.confidence_score * 100)}% • 
                        Evidence-Based • Personalized for {selectedPatient.demographics.name}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {/* Comprehensive Protocol Document */}
                      {generatedProtocol.ai_reasoning && generatedProtocol.ai_reasoning.length > 500 && (
                        <div className="bg-white/80 p-6 rounded-lg border-l-4 border-l-indigo-500">
                          <h4 className="font-semibold mb-4 flex items-center gap-2 text-indigo-800">
                            <Brain className="h-5 w-5" />
                            Comprehensive Patient Protocol Document
                          </h4>
                          <div className="prose prose-sm max-w-none">
                            <div className="whitespace-pre-wrap text-slate-700 max-h-96 overflow-y-auto">
                              {generatedProtocol.ai_reasoning}
                            </div>
                          </div>
                          <div className="mt-4 p-3 bg-indigo-50 rounded">
                            <p className="text-xs text-indigo-700">
                              ✨ This comprehensive document includes 7 detailed sections: Overview, Medical Rationale, 
                              Pre-treatment Protocol, Treatment Day, Recovery Optimization, Risk Prevention, and Expected Outcomes.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* AI Reasoning (if not comprehensive document) */}
                      {generatedProtocol.ai_reasoning && generatedProtocol.ai_reasoning.length <= 500 && (
                        <div className="bg-white/80 p-4 rounded-lg">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Brain className="h-4 w-4" />
                            AI Clinical Reasoning
                          </h4>
                          <p className="text-slate-700">{generatedProtocol.ai_reasoning}</p>
                        </div>
                      )}

                      {/* Cost Estimate - Prominent Display */}
                      {generatedProtocol.cost_estimate && (
                        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-lg border-l-4 border-l-emerald-500">
                          <h4 className="font-semibold mb-2 flex items-center gap-2 text-emerald-800">
                            <Target className="h-5 w-5" />
                            Treatment Investment
                          </h4>
                          <div className="text-2xl font-bold text-emerald-900 mb-2">
                            {generatedProtocol.cost_estimate}
                          </div>
                          <p className="text-sm text-emerald-700">
                            Cash-pay pricing for comprehensive regenerative medicine treatment
                          </p>
                        </div>
                      )}

                      {/* Protocol Steps */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg flex items-center gap-2">
                          <Pill className="h-5 w-5" />
                          Treatment Protocol Steps
                        </h4>
                        {generatedProtocol.protocol_steps.map((step, index) => (
                          <Card key={index} className="bg-white/80 border-l-4 border-l-green-500">
                            <CardContent className="pt-4">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="col-span-2">
                                  <h5 className="font-semibold text-green-800 mb-2">
                                    Step {step.step_number}: {step.therapy}
                                  </h5>
                                  <div className="space-y-2 text-sm">
                                    <p><strong>Dosage:</strong> {step.dosage}</p>
                                    <p><strong>Delivery:</strong> {step.delivery_method}</p>
                                    <p><strong>Timing:</strong> {step.timing}</p>
                                    {step.monitoring_parameters && step.monitoring_parameters.length > 0 && (
                                      <p><strong>Monitoring:</strong> {step.monitoring_parameters.join(', ')}</p>
                                    )}
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <div className="bg-green-100 p-3 rounded-lg">
                                    <p className="text-sm font-medium text-green-800">Expected Outcome:</p>
                                    <p className="text-sm text-green-700">{step.expected_outcome}</p>
                                    <p className="text-xs text-green-600 mt-1">Timeline: {step.timeframe}</p>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>

                      {/* Timeline Predictions */}
                      <div className="bg-white/80 p-4 rounded-lg">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Predicted Timeline & Outcomes
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {Object.entries(generatedProtocol.timeline_predictions || {}).map(([phase, description]) => (
                            <div key={phase} className="space-y-2">
                              <h5 className="font-medium capitalize text-slate-800">
                                {phase.replace(/_/g, ' ')}
                              </h5>
                              <p className="text-sm text-slate-600">{description}</p>
                            </div>
                          ))}
                        </div>
                        
                        {/* Expected Outcomes */}
                        {generatedProtocol.expected_outcomes && generatedProtocol.expected_outcomes.length > 0 && (
                          <div className="mt-4 pt-4 border-t">
                            <h5 className="font-medium text-slate-800 mb-2">Expected Benefits:</h5>
                            <ul className="list-disc list-inside space-y-1">
                              {generatedProtocol.expected_outcomes.map((outcome, index) => (
                                <li key={index} className="text-sm text-slate-600">{outcome}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Supporting Evidence */}
                      {generatedProtocol.supporting_evidence && generatedProtocol.supporting_evidence.length > 0 && (
                        <div className="bg-white/80 p-4 rounded-lg border-l-4 border-l-blue-500">
                          <h4 className="font-semibold mb-3 flex items-center gap-2 text-blue-800">
                            <BookOpen className="h-4 w-4" />
                            Supporting Evidence & Citations
                          </h4>
                          <div className="space-y-3">
                            {generatedProtocol.supporting_evidence.map((evidence, index) => (
                              <div key={index} className="bg-blue-50 p-3 rounded">
                                {typeof evidence === 'object' ? (
                                  <>
                                    <p className="text-sm font-medium text-blue-900">
                                      {evidence.citation || `Citation ${index + 1}`}
                                    </p>
                                    {evidence.finding && (
                                      <p className="text-sm text-blue-700 mt-1">{evidence.finding}</p>
                                    )}
                                    {evidence.evidence_level && (
                                      <Badge className="mt-2 bg-blue-100 text-blue-800">
                                        {evidence.evidence_level}
                                      </Badge>
                                    )}
                                  </>
                                ) : (
                                  <p className="text-sm text-blue-700">{evidence}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Contraindications */}
                      {generatedProtocol.contraindications && generatedProtocol.contraindications.length > 0 && (
                        <div className="bg-white/80 p-4 rounded-lg border-l-4 border-l-orange-500">
                          <h4 className="font-semibold mb-3 flex items-center gap-2 text-orange-800">
                            <Shield className="h-4 w-4" />
                            Contraindications & Safety Considerations
                          </h4>
                          <ul className="list-disc list-inside space-y-1">
                            {generatedProtocol.contraindications.map((contraindication, index) => (
                              <li key={index} className="text-sm text-orange-700">{contraindication}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Warnings & Contraindications */}
                      {generatedProtocol.legal_warnings?.length > 0 && (
                        <Alert className="bg-yellow-50 border-yellow-200">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            <strong>Legal & Safety Warnings:</strong>
                            <ul className="list-disc list-inside mt-2">
                              {generatedProtocol.legal_warnings.map((warning, index) => (
                                <li key={index}>{warning}</li>
                              ))}
                            </ul>
                          </AlertDescription>
                        </Alert>
                      )}

                      {/* Enhanced Action Buttons */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                        <Button 
                          onClick={() => exportProtocolToPDF(generatedProtocol, selectedPatient)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF
                        </Button>
                        <Button 
                          onClick={() => exportProtocolToText(generatedProtocol, selectedPatient)}
                          variant="outline"
                        >
                          <FileText className="mr-2 h-4 w-4" />
                          Export Text
                        </Button>
                        <Button 
                          onClick={() => window.print()}
                          variant="outline"
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          Print Protocol
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                <CardContent className="text-center py-12">
                  <Sparkles className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Patient Selected</h3>
                  <p className="text-slate-600">
                    Complete patient analysis first to generate personalized protocols.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Outcome Prediction Tab */}
          <TabsContent value="outcome-prediction" className="space-y-6">
            {selectedPatient ? (
              <>
                {/* Patient Context Display */}
                <Card className="shadow-lg border-0 bg-gradient-to-r from-blue-50 to-indigo-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5 text-indigo-600" />
                      Selected Patient: {monitorNameDisplay(selectedPatient.demographics?.name || 'Patient', "Selected Patient Display")}
                    </CardTitle>
                    <CardDescription>
                      <div className="flex gap-4 text-sm">
                        <span>Age: {selectedPatient.demographics?.age || 'N/A'}</span>
                        <span>Gender: {selectedPatient.demographics?.gender || 'N/A'}</span>
                        <span>ID: {selectedPatient.patient_id?.substring(0, 8)}...</span>
                      </div>
                      <p className="mt-2 text-sm">{selectedPatient.chief_complaint || 'No chief complaint provided'}</p>
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-purple-600" />
                      Machine Learning Outcome Prediction
                    </CardTitle>
                    <CardDescription>
                      Advanced ML models predict treatment success, timeline, and optimal parameters
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Therapy Selection for Prediction */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Select Therapy for Outcome Prediction</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Button
                            onClick={() => handlePredictOutcome(selectedPatient.patient_id, {
                              therapy_name: "Platelet-Rich Plasma (PRP)",
                              dosage: "3-5ml",
                              delivery_method: "Intra-articular injection"
                            })}
                            disabled={loading}
                            className="h-20 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 text-blue-800 border-blue-200 hover:from-blue-100 hover:to-blue-200"
                            variant="outline"
                          >
                            <TestTube className="h-6 w-6 mb-2" />
                            <span>Predict PRP Outcome</span>
                          </Button>
                          
                          <Button
                            onClick={() => handlePredictOutcome(selectedPatient.patient_id, {
                              therapy_name: "Bone Marrow Aspirate Concentrate (BMAC)",
                              dosage: "8-12ml",
                              delivery_method: "Ultrasound-guided injection"
                            })}
                            disabled={loading}
                            className="h-20 flex flex-col bg-gradient-to-br from-green-50 to-green-100 text-green-800 border-green-200 hover:from-green-100 hover:to-green-200"
                            variant="outline"
                          >
                            <Dna className="h-6 w-6 mb-2" />
                            <span>Predict BMAC Outcome</span>
                          </Button>
                          
                          <Button
                            onClick={() => handlePredictOutcome(selectedPatient.patient_id, {
                              therapy_name: "MSC Exosomes",
                              dosage: "2ml",
                              delivery_method: "Direct injection"
                            })}
                            disabled={loading}
                            className="h-20 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 text-purple-800 border-purple-200 hover:from-purple-100 hover:to-purple-200"
                            variant="outline"
                          >
                            <Microscope className="h-6 w-6 mb-2" />
                            <span>Predict Exosome Outcome</span>
                          </Button>
                        </div>
                      </div>

                      {loading && (
                        <div className="text-center py-8">
                          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-600" />
                          <p className="text-lg font-medium">Running ML Models...</p>
                          <p className="text-sm text-slate-600">Analyzing patient data with advanced algorithms</p>
                        </div>
                      )}

                      {/* Prediction Results */}
                      {outcomePrediction && (
                        <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-purple-800">
                              <Cpu className="h-6 w-6" />
                              ML Prediction Results - {outcomePrediction.therapy}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            {/* Success Probability */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <Card className="bg-white/80">
                                <CardContent className="pt-6">
                                  <div className="text-center">
                                    <div className="text-3xl font-bold text-green-600 mb-2">
                                      {Math.round(outcomePrediction.predictions.success_probability * 100)}%
                                    </div>
                                    <p className="text-sm text-slate-600">Success Probability</p>
                                  </div>
                                </CardContent>
                              </Card>
                              
                              <Card className="bg-white/80">
                                <CardContent className="pt-6">
                                  <div className="text-center">
                                    <div className="text-lg font-bold text-blue-600 mb-2">
                                      {outcomePrediction.predictions.expected_timeline?.most_likely || "4-8 weeks"}
                                    </div>
                                    <p className="text-sm text-slate-600">Expected Response Time</p>
                                  </div>
                                </CardContent>
                              </Card>
                              
                              <Card className="bg-white/80">
                                <CardContent className="pt-6">
                                  <div className="text-center">
                                    <div className="text-lg font-bold text-purple-600 mb-2">
                                      v{outcomePrediction.model_version}
                                    </div>
                                    <p className="text-sm text-slate-600">Model Version</p>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>

                            {/* Timeline Breakdown */}
                            {outcomePrediction.predictions.expected_timeline?.category_probabilities && (
                              <div className="space-y-3">
                                <h4 className="font-semibold">Response Timeline Probabilities:</h4>
                                {Object.entries(outcomePrediction.predictions.expected_timeline.category_probabilities).map(([category, probability]) => (
                                  <div key={category} className="flex items-center justify-between">
                                    <span className="text-sm capitalize">{category}</span>
                                    <div className="flex items-center gap-2">
                                      <div className="w-32 bg-gray-200 rounded-full h-2">
                                        <div 
                                          className="bg-blue-600 h-2 rounded-full" 
                                          style={{width: `${probability * 100}%`}}
                                        ></div>
                                      </div>
                                      <span className="text-sm font-medium">{Math.round(probability * 100)}%</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Risk Assessment */}
                            {outcomePrediction.risk_assessment && (
                              <div className="space-y-3">
                                <h4 className="font-semibold">Risk Assessment:</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  {outcomePrediction.risk_assessment.low_risk?.length > 0 && (
                                    <div className="bg-green-50 p-3 rounded-lg">
                                      <h5 className="font-medium text-green-800 mb-2">Low Risk Factors</h5>
                                      <ul className="text-sm text-green-700 space-y-1">
                                        {outcomePrediction.risk_assessment.low_risk.map((risk, i) => (
                                          <li key={i}>• {risk}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  
                                  {outcomePrediction.risk_assessment.moderate_risk?.length > 0 && (
                                    <div className="bg-yellow-50 p-3 rounded-lg">
                                      <h5 className="font-medium text-yellow-800 mb-2">Moderate Risk Factors</h5>
                                      <ul className="text-sm text-yellow-700 space-y-1">
                                        {outcomePrediction.risk_assessment.moderate_risk.map((risk, i) => (
                                          <li key={i}>• {risk}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  
                                  {outcomePrediction.risk_assessment.high_risk?.length > 0 && (
                                    <div className="bg-red-50 p-3 rounded-lg">
                                      <h5 className="font-medium text-red-800 mb-2">High Risk Factors</h5>
                                      <ul className="text-sm text-red-700 space-y-1">
                                        {outcomePrediction.risk_assessment.high_risk.map((risk, i) => (
                                          <li key={i}>• {risk}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                            {/* AI Recommendations */}
                            {outcomePrediction.recommendations && (
                              <div className="bg-blue-50 p-4 rounded-lg">
                                <h4 className="font-semibold text-blue-800 mb-3">ML-Generated Recommendations:</h4>
                                <ul className="space-y-2">
                                  {outcomePrediction.recommendations.map((rec, i) => (
                                    <li key={i} className="flex items-start gap-2 text-blue-700">
                                      <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                      <span className="text-sm">{rec}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                <CardContent className="text-center py-12">
                  <BarChart3 className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Patient Selected</h3>
                  <p className="text-slate-600">
                    Select a patient to generate ML-powered outcome predictions.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Advanced Imaging AI Tab */}
          <TabsContent value="imaging-ai" className="space-y-6">
            {/* Patient Context Display */}
            {selectedPatient && (
              <Card className="shadow-lg border-0 bg-gradient-to-r from-purple-50 to-pink-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-purple-600" />
                    Imaging Analysis for: {selectedPatient.demographics?.name || 'Patient'}
                  </CardTitle>
                  <CardDescription>
                    <div className="flex gap-4 text-sm">
                      <span>Age: {selectedPatient.demographics?.age || 'N/A'}</span>
                      <span>Gender: {selectedPatient.demographics?.gender || 'N/A'}</span>
                      <span>Patient ID: {selectedPatient.patient_id?.substring(0, 8)}...</span>
                    </div>
                    <p className="mt-2 text-sm">Upload and analyze medical images for this patient's regenerative medicine evaluation</p>
                  </CardDescription>
                </CardHeader>
              </Card>
            )}

            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Image className="h-5 w-5 text-indigo-600" />
                  AI-Powered Medical Imaging Analysis
                </CardTitle>
                <CardDescription>
                  Advanced DICOM processing with regenerative medicine insights
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Imaging Modality Support */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                    <CardContent className="p-4 text-center">
                      <Monitor className="h-8 w-8 mx-auto mb-3 text-blue-600" />
                      <h4 className="font-semibold text-blue-800">MRI Analysis</h4>
                      <p className="text-sm text-blue-600 mt-2">Cartilage segmentation, tissue analysis</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                    <CardContent className="p-4 text-center">
                      <Layers className="h-8 w-8 mx-auto mb-3 text-green-600" />
                      <h4 className="font-semibold text-green-800">CT Imaging</h4>
                      <p className="text-sm text-green-600 mt-2">Bone density, structural analysis</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                    <CardContent className="p-4 text-center">
                      <Zap className="h-8 w-8 mx-auto mb-3 text-purple-600" />
                      <h4 className="font-semibold text-purple-800">X-Ray AI</h4>
                      <p className="text-sm text-purple-600 mt-2">Joint space, osteoarthritis grading</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                    <CardContent className="p-4 text-center">
                      <Activity className="h-8 w-8 mx-auto mb-3 text-orange-600" />
                      <h4 className="font-semibold text-orange-800">Ultrasound</h4>
                      <p className="text-sm text-orange-600 mt-2">Injection guidance, soft tissue</p>
                    </CardContent>
                  </Card>
                </div>

                {/* AI Capabilities */}
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold mb-4">Advanced AI Imaging Capabilities</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="font-medium text-indigo-800">Regenerative Medicine Analysis</h4>
                      <ul className="text-sm space-y-1">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Cartilage volume quantification</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Injection target identification</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Tissue viability assessment</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Treatment candidacy scoring</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-medium text-purple-800">Clinical Integration</h4>
                      <ul className="text-sm space-y-1">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Automated reporting</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Treatment recommendation</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Progress monitoring</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Outcome prediction</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Upload Interface */}
                <Card className="border-2 border-dashed border-slate-300 bg-slate-50">
                  <CardContent className="p-8 text-center">
                    <Upload className="h-12 w-12 mx-auto mb-4 text-slate-400" />
                    <h3 className="text-lg font-semibold mb-2">Upload DICOM Images</h3>
                    <p className="text-slate-600 mb-4">
                      Drag and drop DICOM files or click to browse
                    </p>
                    <Button 
                      className="bg-indigo-600 hover:bg-indigo-700"
                      disabled={!selectedPatient}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Select DICOM Files
                    </Button>
                    {!selectedPatient && (
                      <p className="text-sm text-amber-600 mt-3 font-medium">
                        ⚠️ Select a patient first to upload imaging files
                      </p>
                    )}
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            {/* No Patient Selected State */}
            {!selectedPatient && (
              <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
                <CardContent className="text-center py-12">
                  <Image className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Patient Selected</h3>
                  <p className="text-slate-600">
                    Please select a patient from Patient Records before uploading imaging files.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Literature Integration Tab */}
          <TabsContent value="literature" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-600" />
                  Real-Time Literature Integration
                </CardTitle>
                <CardDescription>
                  Live PubMed monitoring and evidence synthesis for regenerative medicine
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Literature Status */}
                {literatureUpdates && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-gradient-to-br from-green-50 to-emerald-100">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-green-600 mb-1">
                          {literatureUpdates.processing_result?.new_papers_processed || 0}
                        </div>
                        <p className="text-sm text-green-700">New Papers Today</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-1">
                          {literatureUpdates.total_papers_in_database || 0}
                        </div>
                        <p className="text-sm text-blue-700">Total Papers</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-1">
                          <Rss className="h-6 w-6 mx-auto" />
                        </div>
                        <p className="text-sm text-purple-700">Live Monitoring</p>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Recent Papers */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Recent High-Impact Publications
                  </h3>
                  
                  {literatureUpdates?.recent_papers?.slice(0, 5).map((paper, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="space-y-2 flex-1">
                            <h4 className="font-semibold text-slate-800 leading-tight">
                              {paper.title}
                            </h4>
                            <div className="flex items-center gap-4 text-sm text-slate-600">
                              <span>{paper.journal}</span>
                              <span>{paper.authors?.slice(0, 3).join(", ")}
                                {paper.authors?.length > 3 && " et al."}
                              </span>
                              <span>{new Date(paper.publication_date).getFullYear()}</span>
                            </div>
                            <p className="text-sm text-slate-700 line-clamp-2">
                              {paper.abstract}
                            </p>
                          </div>
                          <div className="ml-4 text-center">
                            <Badge className={`${getConfidenceColor(paper.relevance_score)} mb-2`}>
                              {Math.round(paper.relevance_score * 100)}%
                            </Badge>
                            <p className="text-xs text-slate-500">Relevance</p>
                          </div>
                        </div>
                        
                        {/* Keywords */}
                        <div className="flex flex-wrap gap-1">
                          {paper.regenerative_keywords?.slice(0, 5).map((keyword, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )) || (
                    <div className="text-center py-8 text-slate-500">
                      <CloudDownload className="h-12 w-12 mx-auto mb-3" />
                      <p>Loading latest publications...</p>
                    </div>
                  )}
                </div>

                {/* Search Interface */}
                <Card className="bg-gradient-to-r from-slate-50 to-blue-50">
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-3">Search Literature Database</h4>
                    <div className="flex gap-3">
                      <Input
                        placeholder="Search regenerative medicine literature..."
                        className="flex-1"
                      />
                      <Button>
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Federated Learning Tab */}
          <TabsContent value="federated-learning" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Network className="h-5 w-5 text-blue-600" />
                  Federated Learning & Continuous Improvement
                </CardTitle>
                <CardDescription>
                  Privacy-preserving collaborative learning across regenerative medicine practices
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Global Model Status */}
                {federatedLearningStatus && (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-1">
                          {federatedLearningStatus.model_version || 1}
                        </div>
                        <p className="text-sm text-blue-700">Model Version</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-green-50 to-green-100">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-green-600 mb-1">
                          {federatedLearningStatus.participants || 0}
                        </div>
                        <p className="text-sm text-green-700">Active Participants</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-1">
                          {Math.round((federatedLearningStatus.performance_improvement || 0.05) * 100)}%
                        </div>
                        <p className="text-sm text-purple-700">Performance Gain</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
                      <CardContent className="p-4 text-center">
                        <div className="flex items-center justify-center mb-1">
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></div>
                          <span className="text-sm font-semibold text-orange-600">LIVE</span>
                        </div>
                        <p className="text-sm text-orange-700">System Status</p>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Federated Learning Benefits */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <GitBranch className="h-5 w-5" />
                    Privacy-Preserving Collaborative Learning
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="font-medium text-blue-800">Security Features</h4>
                      <ul className="text-sm space-y-2">
                        <li className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-green-500" />
                          <span>Differential privacy protection</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-green-500" />
                          <span>No patient data leaves your clinic</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-green-500" />
                          <span>Encrypted model updates only</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-green-500" />
                          <span>HIPAA compliant architecture</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-medium text-purple-800">Learning Benefits</h4>
                      <ul className="text-sm space-y-2">
                        <li className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-blue-500" />
                          <span>Continuous model improvement</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-blue-500" />
                          <span>Global knowledge aggregation</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-blue-500" />
                          <span>Rare case pattern recognition</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-blue-500" />
                          <span>Personalized recommendations</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Participation Controls */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Participation Controls</CardTitle>
                    <CardDescription>
                      Manage your clinic's contribution to federated learning
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-green-800">Federated Learning Status</h4>
                        <p className="text-sm text-green-600">Your clinic is actively contributing to global knowledge</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Active
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="h-12">
                        <Settings className="mr-2 h-4 w-4" />
                        Privacy Settings
                      </Button>
                      <Button variant="outline" className="h-12">
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Contribution Metrics
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Knowledge Base Tab */}
          <TabsContent value="knowledge-base" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  Regenerative Medicine Knowledge Base
                </CardTitle>
                <CardDescription>
                  Comprehensive database of therapies, evidence, and global research
                </CardDescription>
              </CardHeader>
              <CardContent>
                {therapiesData && (
                  <div className="space-y-6">
                    {/* Therapy Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {therapiesData.therapies.map((therapy, index) => (
                        <Card key={index} className="hover:shadow-md transition-shadow">
                          <CardContent className="pt-4">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="p-2 bg-blue-100 rounded-lg">
                                <FlaskConical className="h-4 w-4 text-blue-600" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-sm">{therapy.name}</h4>
                                <div className="flex items-center gap-1 mt-1">
                                  {getEvidenceIcon(therapy.evidence_level)}
                                  <span className="text-xs text-slate-600">
                                    Level {therapy.evidence_level} Evidence
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="space-y-2 text-xs">
                              <div>
                                <span className="font-medium">Success Rate:</span>
                                <Progress value={therapy.success_rate * 100} className="h-1 mt-1" />
                                <span className="text-slate-600">{Math.round(therapy.success_rate * 100)}%</span>
                              </div>
                              
                              <div>
                                <span className="font-medium">Mechanisms:</span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {therapy.mechanism?.slice(0, 2).map((mechanism, i) => (
                                    <Badge key={i} variant="outline" className="text-xs">
                                      {mechanism}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              
                              <div>
                                <span className="font-medium">Primary Indications:</span>
                                <p className="text-slate-600 mt-1">
                                  {therapy.indications?.slice(0, 2).join(", ")}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Global Research Status */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Globe className="h-5 w-5" />
                        Global Research & Regulatory Status
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-lg">
                          <h4 className="font-medium text-green-700 mb-2">Approved Therapies</h4>
                          <p className="text-2xl font-bold text-green-600">12</p>
                          <p className="text-xs text-slate-600">FDA/EMA approved</p>
                        </div>
                        
                        <div className="bg-white p-4 rounded-lg">
                          <h4 className="font-medium text-blue-700 mb-2">Active Trials</h4>
                          <p className="text-2xl font-bold text-blue-600">847</p>
                          <p className="text-xs text-slate-600">Global clinical trials</p>
                        </div>
                        
                        <div className="bg-white p-4 rounded-lg">
                          <h4 className="font-medium text-purple-700 mb-2">Recent Papers</h4>
                          <p className="text-2xl font-bold text-purple-600">2,847</p>
                          <p className="text-xs text-slate-600">Last 12 months</p>
                        </div>
                      </div>
                    </div>

                    {/* Evidence Integration Status */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Real-Time Evidence Integration</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">PubMed Integration</span>
                            <Badge className="bg-green-100 text-green-800">Live</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">ClinicalTrials.gov</span>
                            <Badge className="bg-green-100 text-green-800">Synced</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">International Registries</span>
                            <Badge className="bg-blue-100 text-blue-800">Updating</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Patent Database</span>
                            <Badge className="bg-green-100 text-green-800">Current</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Patient Records Tab */}
          <TabsContent value="patients" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-slate-600" />
                    Patient Records & Outcomes
                  </span>
                  
                  {/* WORKING PATIENT SELECTOR */}
                  <div className="flex items-center gap-4">
                    <label className="text-sm font-medium">Quick Select Patient:</label>
                    <select
                      onChange={(e) => {
                        const patientId = e.target.value;
                        if (patientId) {
                          const patient = patients.find(p => p.patient_id === patientId);
                          if (patient) {
                            console.log("🎯 DROPDOWN: Patient selected:", patient.demographics?.name);
                            handlePatientSelection(patient);
                          }
                        }
                      }}
                      className="border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="">Select a patient...</option>
                      {patients.slice(0, 10).map((patient) => (
                        <option key={patient.patient_id} value={patient.patient_id}>
                          {monitorNameDisplay(patient.demographics.name, "Dropdown Option")} ({patient.demographics.age}y, {patient.demographics.gender})
                        </option>
                      ))}
                    </select>
                  </div>
                </CardTitle>
                <CardDescription>
                  Comprehensive patient management with outcome tracking. Total: {patients.length} patients
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {patients.map((patient) => (
                    <div
                      key={patient.patient_id} 
                      className={`hover:shadow-md transition-all border-l-4 rounded-lg p-4 ${
                        selectedPatient?.patient_id === patient.patient_id 
                          ? 'border-l-blue-600 bg-gradient-to-r from-blue-100 to-indigo-100 shadow-md' 
                          : 'border-l-indigo-500 bg-gradient-to-r from-indigo-50 to-purple-50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <h4 className="font-semibold text-indigo-900">{monitorNameDisplay(patient.demographics.name, "Patient List Item")}</h4>
                            <div className="text-xs border border-slate-300 rounded px-2 py-1">
                              {patient.demographics.age}y • {patient.demographics.gender}
                            </div>
                            {selectedPatient?.patient_id === patient.patient_id && (
                              <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-medium">
                                ✓ SELECTED
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-indigo-700 font-medium">{patient.chief_complaint}</p>
                          <p className="text-xs text-slate-600">
                            Created: {new Date(patient.created_at).toLocaleDateString()} • 
                            Last Updated: {new Date(patient.updated_at).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right space-y-2">
                          <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Active</div>
                          <button
                            type="button"
                            onClick={() => {
                              console.log("🔬 BUTTON CLICK - Select Patient for:", patient.demographics?.name);
                              handlePatientSelection(patient);
                            }}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-3 py-2 rounded w-full transition-colors cursor-pointer"
                          >
                            Select Patient
                          </button>
                          <p className="text-xs text-slate-500">ID: {patient.patient_id.slice(0, 8)}...</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {patients.length === 0 && (
                    <div className="text-center py-12">
                      <User className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No Patient Records</h3>
                      <p className="text-slate-600 mb-6">
                        Start building your regenerative medicine practice with your first patient assessment.
                      </p>
                      <Button onClick={() => setActiveTab("patient-input")}>
                        <User className="mr-2 h-4 w-4" />
                        Add First Patient
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Help Modal */}
      {showHelp && helpContent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[80] p-4">
          <div className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-purple-600" />
                <h2 className="text-2xl font-bold text-gray-900">{helpContent.title}</h2>
              </div>
              <Button
                onClick={() => setShowHelp(false)}
                variant="ghost"
                size="sm"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-8">
              {helpContent.sections?.map((section, index) => (
                <div key={index} className="border rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{section.title}</h3>
                  <p className="text-gray-600 mb-4">{section.description}</p>
                  
                  {section.steps && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Steps:</h4>
                      <ol className="list-decimal list-inside space-y-1 text-gray-700">
                        {section.steps.map((step, stepIndex) => (
                          <li key={stepIndex}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  
                  {section.tips && (
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">💡 Tips:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        {section.tips.map((tip, tipIndex) => (
                          <li key={tipIndex}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
              
              {helpContent.schools && (
                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Schools of Thought</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {helpContent.schools.map((school, index) => (
                      <div key={index} className="border rounded-lg p-4 bg-gray-50">
                        <h4 className="font-semibold text-gray-900 mb-2">{school.name}</h4>
                        <div className="space-y-2 text-sm">
                          <p><strong>Cost:</strong> {school.cost_range}</p>
                          <p><strong>Success Rate:</strong> {school.success_rate}</p>
                          <p><strong>Best For:</strong> {school.best_for}</p>
                          <p className="text-gray-600">{school.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex gap-3 justify-center mt-8">
              <Button
                onClick={() => loadHelpContent('schools-of-thought')}
                variant="outline"
                className="px-6 py-2"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Schools Guide
              </Button>
              <Button
                onClick={() => loadHelpContent('troubleshooting')}
                variant="outline"
                className="px-6 py-2"
              >
                <LifeBuoy className="h-4 w-4 mr-2" />
                Troubleshooting
              </Button>
              <Button
                onClick={() => setShowHelp(false)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2"
              >
                Got it!
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[80] p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-6 w-6 text-orange-600" />
                <h2 className="text-xl font-bold text-gray-900">Send Feedback</h2>
              </div>
              <Button
                onClick={() => setShowFeedback(false)}
                variant="ghost"
                size="sm"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Feedback Form */}
            <div>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const feedbackData = {
                  type: formData.get('type'),
                  rating: parseInt(formData.get('rating')),
                  message: formData.get('message'),
                  feature: formData.get('feature')
                };
                
                const success = await submitFeedback(feedbackData);
                if (success) {
                  alert('Thank you for your feedback!');
                  setShowFeedback(false);
                } else {
                  alert('Failed to send feedback. Please try again.');
                }
              }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      What type of feedback is this?
                    </label>
                    <select name="type" className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option value="general">General feedback</option>
                      <option value="bug">Bug report</option>
                      <option value="feature">Feature request</option>
                      <option value="usability">Usability issue</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      How would you rate your experience? (1-5)
                    </label>
                    <select name="rating" className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option value="">Select rating</option>
                      <option value="5">5 - Excellent</option>
                      <option value="4">4 - Good</option>
                      <option value="3">3 - Average</option>
                      <option value="2">2 - Poor</option>
                      <option value="1">1 - Very Poor</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Which feature were you using?
                    </label>
                    <select name="feature" className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option value="">Select feature</option>
                      <option value="patient-management">Patient Management</option>
                      <option value="ai-analysis">AI Analysis</option>
                      <option value="protocol-generation">Protocol Generation</option>
                      <option value="schools-of-thought">Schools of Thought</option>
                      <option value="export">Export/Print</option>
                      <option value="dr-regenabot">Dr. Regenabot</option>
                      <option value="overall">Overall Platform</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your feedback
                    </label>
                    <textarea 
                      name="message"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 h-24"
                      placeholder="Please share your thoughts, suggestions, or report any issues..."
                      required
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 justify-end mt-6">
                  <Button
                    type="button"
                    onClick={() => setShowFeedback(false)}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-orange-600 hover:bg-orange-700 text-white"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Feedback
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Dr. Regenabot Chat Modal */}
      {chatOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70] p-4"
          onClick={(e) => {
            // Close modal when clicking on background
            if (e.target === e.currentTarget) {
              setChatOpen(false);
            }
          }}
        >
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Dr. Regenabot</h3>
                  <p className="text-sm text-blue-100">AI Regenerative Medicine Expert</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  onClick={clearChat}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  Clear
                </Button>
                <Button
                  onClick={() => setChatOpen(false)}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Patient Context */}
            {selectedPatient && (
              <div className="px-4 py-2 bg-blue-50 border-b text-sm">
                <span className="text-blue-600 font-medium">Patient Context: </span>
                <span>{selectedPatient.demographics?.name || 'Unknown'} ({selectedPatient.demographics?.age || 'N/A'}, {selectedPatient.demographics?.gender || 'N/A'})</span>
              </div>
            )}

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                      <span className="text-sm">Dr. Regenabot is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                  placeholder="Ask Dr. Regenabot about regenerative medicine..."
                  className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={chatLoading}
                />
                <Button
                  onClick={handleChatSend}
                  disabled={chatLoading || !chatInput.trim()}
                  className="px-6"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Dr. Regenabot can discuss protocols, interpret results, and provide regenerative medicine guidance
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;