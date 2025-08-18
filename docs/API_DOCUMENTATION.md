# RegenPro.ai API Documentation
## Complete REST API Reference

### Table of Contents
1. [Authentication](#authentication)
2. [Core Endpoints](#core-endpoints)
3. [Patient Management](#patient-management)
4. [File Processing](#file-processing)
5. [AI Analysis](#ai-analysis)
6. [Protocol Generation](#protocol-generation)
7. [System Monitoring](#system-monitoring)
8. [Error Handling](#error-handling)
9. [Rate Limits](#rate-limits)
10. [Integration Examples](#integration-examples)

---

## Authentication

### Authentication Methods
RegenPro.ai uses JWT-based authentication with Bearer tokens.

#### Obtain Access Token
```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "practitioner@clinic.com",
  "password": "secure_password"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 1800,
  "practitioner_id": "prac_123456",
  "permissions": ["read:patients", "write:patients", "generate:protocols"]
}
```

#### Using Access Token
Include the token in all API requests:
```bash
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Core Endpoints

### Base URLs
- **Production**: `https://api.regenpro.ai`
- **Staging**: `https://api-staging.regenpro.ai`
- **Development**: `http://localhost:8001`

### Common Headers
```bash
Content-Type: application/json
Authorization: Bearer {access_token}
User-Agent: YourApp/1.0
```

### Response Format
All API responses follow this structure:
```json
{
  "status": "success|error",
  "data": {...},
  "message": "Optional human-readable message",
  "timestamp": "2025-03-15T10:30:00Z",
  "request_id": "req_abc123"
}
```

---

## Patient Management

### Create Patient
Create a new patient record.

```bash
POST /api/patients
Content-Type: application/json
Authorization: Bearer {token}

{
  "demographics": {
    "name": "John Hudson",
    "age": 52,
    "gender": "Male",
    "date_of_birth": "1971-03-15"
  },
  "chief_complaint": "Chronic knee pain and shoulder discomfort",
  "medical_history": [
    "Previous ACL surgery (2019)",
    "Rotator cuff repair (2020)",
    "Hypertension (controlled)"
  ],
  "medications": [
    "Lisinopril 10mg daily",
    "Ibuprofen 600mg PRN"
  ],
  "allergies": ["NKDA"],
  "social_history": {
    "smoking": false,
    "alcohol": "occasional",
    "exercise": "limited due to pain"
  }
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "patient_id": "pat_789abc123",
    "demographics": {...},
    "created_at": "2025-03-15T10:30:00Z",
    "practitioner_id": "prac_123456"
  }
}
```

### Get Patient
Retrieve patient information by ID.

```bash
GET /api/patients/{patient_id}
Authorization: Bearer {token}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "patient_id": "pat_789abc123",
    "demographics": {
      "name": "John Hudson",
      "age": 52,
      "gender": "Male"
    },
    "chief_complaint": "Chronic knee pain and shoulder discomfort",
    "medical_history": [...],
    "files": [
      {
        "file_id": "file_123",
        "filename": "xray_knee.jpg",
        "type": "imaging",
        "upload_date": "2025-03-15T10:35:00Z",
        "processing_status": "completed"
      }
    ]
  }
}
```

### List Patients
Get all patients for the authenticated practitioner.

```bash
GET /api/patients?limit=20&offset=0&search=john
Authorization: Bearer {token}
```

**Query Parameters:**
- `limit` (optional): Number of results (default: 20, max: 100)
- `offset` (optional): Pagination offset (default: 0)
- `search` (optional): Search by name or patient ID
- `sort` (optional): Sort field (name, created_at, updated_at)
- `order` (optional): Sort order (asc, desc)

**Response:**
```json
{
  "status": "success",
  "data": {
    "patients": [...],
    "total": 150,
    "limit": 20,
    "offset": 0,
    "has_more": true
  }
}
```

### Update Patient
Update patient information.

```bash
PUT /api/patients/{patient_id}
Content-Type: application/json
Authorization: Bearer {token}

{
  "demographics": {
    "name": "John Hudson",
    "age": 53
  },
  "medications": [
    "Lisinopril 10mg daily",
    "Celecoxib 200mg daily"
  ]
}
```

### Delete Patient
Delete a patient record (requires special permissions).

```bash
DELETE /api/patients/{patient_id}
Authorization: Bearer {token}
```

---

## File Processing

### Upload File
Upload medical files for processing.

```bash
POST /api/files/upload
Content-Type: multipart/form-data
Authorization: Bearer {token}

Form Data:
- file: [binary file data]
- patient_id: pat_789abc123
- file_type: imaging|labs|genetics|clinical_notes (optional, auto-detected)
- metadata: {"description": "Knee X-ray lateral view"} (optional)
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "file_id": "file_456def789",
    "filename": "knee_xray_lateral.jpg",
    "file_type": "imaging",
    "size_bytes": 2547891,
    "processing_status": "processing",
    "upload_url": "https://secure.regenpro.ai/files/file_456def789",
    "estimated_processing_time": 30
  }
}
```

### Get File Status
Check processing status of uploaded file.

```bash
GET /api/files/{file_id}/status
Authorization: Bearer {token}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "file_id": "file_456def789",
    "processing_status": "completed|processing|failed",
    "progress_percentage": 100,
    "extraction_results": {
      "file_type": "imaging",
      "findings": [
        "Moderate joint space narrowing in medial compartment",
        "Small effusion present",
        "No acute fracture identified"
      ],
      "structured_data": {
        "joint_assessed": "knee",
        "laterality": "right",
        "study_date": "2025-03-10",
        "modality": "X-ray"
      }
    }
  }
}
```

### List Files
Get all files for a patient.

```bash
GET /api/patients/{patient_id}/files?type=imaging
Authorization: Bearer {token}
```

**Query Parameters:**
- `type` (optional): Filter by file type (imaging, labs, genetics, clinical_notes)
- `status` (optional): Filter by processing status

### Delete File
Remove a file and its associated data.

```bash
DELETE /api/files/{file_id}
Authorization: Bearer {token}
```

---

## AI Analysis

### Generate Comprehensive Analysis
Create comprehensive AI analysis from patient data.

```bash
POST /api/analysis/comprehensive
Content-Type: application/json
Authorization: Bearer {token}

{
  "patient_id": "pat_789abc123",
  "include_sections": [
    "differential_diagnosis",
    "regenerative_assessment",
    "risk_factors",
    "biomarker_analysis"
  ],
  "analysis_options": {
    "confidence_threshold": 0.7,
    "include_experimental": false,
    "focus_areas": ["musculoskeletal", "pain_management"]
  }
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "analysis_id": "analysis_987zyx654",
    "patient_id": "pat_789abc123",
    "differential_diagnosis": [
      {
        "condition": "Osteoarthritis of the knee",
        "confidence": 0.89,
        "supporting_evidence": [
          "Joint space narrowing on imaging",
          "Age and gender demographics",
          "Chronic pain pattern"
        ],
        "icd10_codes": ["M17.9"]
      }
    ],
    "regenerative_assessment": {
      "candidacy_score": 85,
      "optimal_therapies": ["PRP", "BMAC", "Hyaluronic acid"],
      "contraindications": [],
      "expected_outcomes": {
        "pain_reduction": "60-80%",
        "functional_improvement": "moderate to significant",
        "timeline": "6-12 weeks"
      }
    },
    "risk_factors": [
      {
        "factor": "Age >50",
        "risk_level": "moderate",
        "mitigation": "Age-appropriate protocol modifications"
      }
    ],
    "biomarker_analysis": {
      "inflammatory_markers": {
        "ESR": {"value": 25, "reference": "<20", "significance": "mild elevation"},
        "CRP": {"value": 2.1, "reference": "<3.0", "significance": "within normal"}
      },
      "metabolic_markers": {...}
    },
    "confidence_scores": {
      "overall_analysis": 0.87,
      "diagnosis_accuracy": 0.89,
      "treatment_recommendations": 0.85
    },
    "created_at": "2025-03-15T10:45:00Z"
  }
}
```

### Get Analysis Results
Retrieve existing analysis results.

```bash
GET /api/analysis/{analysis_id}
Authorization: Bearer {token}
```

### List Patient Analyses
Get all analyses for a patient.

```bash
GET /api/patients/{patient_id}/analyses
Authorization: Bearer {token}
```

---

## Protocol Generation

### Generate Protocol
Create treatment protocol based on analysis and school of thought.

```bash
POST /api/protocols/generate
Content-Type: application/json
Authorization: Bearer {token}

{
  "patient_id": "pat_789abc123",
  "school_of_thought": "traditional_autologous|autologous_non_us|biologics|experimental|ai_optimized",
  "analysis_id": "analysis_987zyx654",
  "customization": {
    "focus_areas": ["pain_reduction", "functional_improvement"],
    "budget_constraint": 5000,
    "timeline_preference": "aggressive|standard|conservative"
  },
  "include_evidence": true
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "protocol_id": "protocol_555ttt888",
    "patient_id": "pat_789abc123",
    "school_of_thought": "traditional_autologous",
    "title": "Comprehensive Regenerative Medicine Protocol",
    "sections": {
      "overview": {
        "title": "Treatment Overview",
        "content": "This protocol outlines a comprehensive approach using autologous regenerative therapies...",
        "confidence_score": 0.92
      },
      "procedures": {
        "title": "Detailed Procedures",
        "content": "1. PRP Preparation and Injection...",
        "procedures": [
          {
            "name": "Platelet Rich Plasma (PRP) Injection",
            "dosage": "5-7ml concentrated PRP",
            "frequency": "3 treatments, 2-4 weeks apart",
            "technique": "Ultrasound-guided intra-articular injection"
          }
        ]
      },
      "medications": {
        "title": "Medication Protocol",
        "medications": [
          {
            "name": "Celecoxib",
            "dosage": "200mg",
            "frequency": "Daily for 2 weeks pre-treatment",
            "purpose": "Anti-inflammatory optimization"
          }
        ]
      },
      "cost_analysis": {
        "title": "Cost Estimates",
        "total_range": "$3,500 - $4,500",
        "breakdown": [
          {"item": "PRP treatments (3x)", "cost": "$2,100 - $2,700"},
          {"item": "Ultrasound guidance", "cost": "$450 - $600"},
          {"item": "Follow-up visits", "cost": "$300 - $400"}
        ]
      },
      "timeline": {
        "title": "Treatment Timeline",
        "total_duration": "12-16 weeks",
        "phases": [
          {
            "phase": "Preparation",
            "duration": "2 weeks",
            "activities": ["Medication optimization", "Baseline assessments"]
          },
          {
            "phase": "Treatment",
            "duration": "6-8 weeks",
            "activities": ["PRP injections", "Physical therapy"]
          }
        ]
      },
      "evidence": {
        "title": "Supporting Evidence",
        "citations": [
          {
            "title": "Efficacy of PRP in knee osteoarthritis: systematic review",
            "authors": "Smith et al.",
            "journal": "J Orthop Res",
            "year": 2024,
            "pmid": "38123456",
            "evidence_level": "1A",
            "summary": "High-quality evidence supporting PRP efficacy..."
          }
        ]
      },
      "contraindications": {
        "title": "Contraindications and Precautions",
        "absolute_contraindications": [],
        "relative_contraindications": ["Active infection", "Malignancy"],
        "precautions": ["Monitor for allergic reactions"]
      }
    },
    "confidence_score": 0.88,
    "evidence_strength": "A",
    "created_at": "2025-03-15T11:00:00Z"
  }
}
```

### Generate Comprehensive Protocol
Create detailed protocol with enhanced evidence integration.

```bash
POST /api/protocols/generate-comprehensive
Content-Type: application/json
Authorization: Bearer {token}

{
  "patient_id": "pat_789abc123",
  "school_of_thought": "ai_optimized",
  "include_literature_search": true,
  "evidence_requirements": {
    "minimum_level": "2B",
    "recent_studies_only": true,
    "include_meta_analyses": true
  }
}
```

### Get Protocol
Retrieve generated protocol.

```bash
GET /api/protocols/{protocol_id}
Authorization: Bearer {token}
```

### Export Protocol
Generate downloadable protocol documents.

```bash
GET /api/protocols/{protocol_id}/export?format=pdf&include_letterhead=true
Authorization: Bearer {token}
```

**Query Parameters:**
- `format`: pdf|docx|txt|html (default: pdf)
- `include_letterhead`: Include practice branding (default: false)
- `sections`: Comma-separated list of sections to include
- `template`: Use specific template (clinical|research|patient_education)

### List Protocols
Get protocols for practitioner or patient.

```bash
GET /api/protocols?patient_id=pat_789abc123&school=traditional_autologous
Authorization: Bearer {token}
```

---

## System Monitoring

### Health Check
Get system health status.

```bash
GET /api/health
```

**Response:**
```json
{
  "status": "healthy|degraded|unhealthy",
  "timestamp": "2025-03-15T11:15:00Z",
  "version": "RegenPro.ai-v1.0",
  "services": {
    "database": "healthy",
    "llm": "healthy",
    "file_processor": "healthy"
  },
  "performance": {
    "avg_response_time": 0.145,
    "total_requests": 5247,
    "recent_requests": 87,
    "error_rate": 0.3,
    "uptime_seconds": 432000
  },
  "system": {
    "memory_usage_mb": 2847.3,
    "cpu_percent": 23.5,
    "disk_usage_percent": 67.2
  }
}
```

### Performance Metrics
Get detailed performance data.

```bash
GET /api/performance
Authorization: Bearer {token}
```

**Response:**
```json
{
  "performance": {
    "avg_response_time": 0.145,
    "p95_response_time": 0.420,
    "p99_response_time": 1.250,
    "total_requests": 5247,
    "error_counts": {
      "/api/protocols/generate": 2,
      "/api/files/upload": 1
    }
  },
  "cache_stats": {
    "protocol_cache_size": 127,
    "patient_cache_size": 445,
    "analysis_cache_size": 67,
    "cache_hit_rate": 0.847
  },
  "system_metrics": {
    "memory_usage": {
      "rss_mb": 2847.3,
      "vms_mb": 8439.2,
      "percent": 71.2
    },
    "cpu": {
      "percent": 23.5,
      "count": 16
    }
  }
}
```

---

## Error Handling

### Error Response Format
```json
{
  "status": "error",
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Patient ID is required",
    "details": {
      "field": "patient_id",
      "constraint": "required"
    }
  },
  "request_id": "req_abc123",
  "timestamp": "2025-03-15T11:20:00Z"
}
```

### Common Error Codes

#### Authentication Errors
- `AUTH_REQUIRED` (401): Missing or invalid authentication
- `AUTH_EXPIRED` (401): Token has expired
- `INSUFFICIENT_PERMISSIONS` (403): User lacks required permissions

#### Validation Errors
- `VALIDATION_ERROR` (400): Invalid request data
- `PATIENT_NOT_FOUND` (404): Patient ID not found
- `FILE_TOO_LARGE` (413): File exceeds size limit
- `UNSUPPORTED_FORMAT` (415): File format not supported

#### Processing Errors
- `PROCESSING_FAILED` (500): File processing failed
- `AI_ANALYSIS_ERROR` (503): AI analysis service unavailable
- `PROTOCOL_GENERATION_FAILED` (500): Protocol generation error

#### Rate Limiting
- `RATE_LIMIT_EXCEEDED` (429): Too many requests

### Error Recovery
Most errors include suggested remediation steps:

```json
{
  "error": {
    "code": "FILE_PROCESSING_FAILED",
    "message": "Unable to extract data from uploaded file",
    "remediation": {
      "suggestions": [
        "Ensure file is not corrupted",
        "Try uploading a different file format",
        "Contact support if issue persists"
      ],
      "retry_allowed": true,
      "retry_after": 60
    }
  }
}
```

---

## Rate Limits

### Rate Limit Headers
All responses include rate limiting information:

```bash
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 987
X-RateLimit-Reset: 1647345600
X-RateLimit-Window: 3600
```

### Default Limits
- **General API**: 1000 requests/hour per user
- **File Upload**: 50 uploads/hour per user
- **Protocol Generation**: 100 protocols/hour per user
- **AI Analysis**: 200 analyses/hour per user

### Rate Limit Exceeded Response
```json
{
  "status": "error",
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Rate limit exceeded. Try again in 47 seconds.",
    "retry_after": 47
  }
}
```

---

## Integration Examples

### Python SDK Example
```python
import requests
from regenpro_sdk import RegenProClient

# Initialize client
client = RegenProClient(
    api_key="your_api_key",
    base_url="https://api.regenpro.ai"
)

# Create patient
patient = client.patients.create({
    "demographics": {
        "name": "Jane Doe",
        "age": 45,
        "gender": "Female"
    },
    "chief_complaint": "Chronic shoulder pain"
})

# Upload file
file_result = client.files.upload(
    patient_id=patient.patient_id,
    file_path="./shoulder_mri.dcm",
    file_type="imaging"
)

# Wait for processing
while file_result.processing_status != "completed":
    time.sleep(5)
    file_result = client.files.get_status(file_result.file_id)

# Generate analysis
analysis = client.analysis.generate_comprehensive(
    patient_id=patient.patient_id
)

# Generate protocol
protocol = client.protocols.generate(
    patient_id=patient.patient_id,
    school_of_thought="traditional_autologous",
    analysis_id=analysis.analysis_id
)

# Export PDF
pdf_data = client.protocols.export(
    protocol_id=protocol.protocol_id,
    format="pdf"
)

with open("protocol.pdf", "wb") as f:
    f.write(pdf_data)
```

### JavaScript/Node.js Example
```javascript
const RegenProAPI = require('@regenpro/api-client');

const client = new RegenProAPI({
  apiKey: 'your_api_key',
  baseURL: 'https://api.regenpro.ai'
});

async function generateProtocol() {
  try {
    // Create patient
    const patient = await client.patients.create({
      demographics: {
        name: 'John Smith',
        age: 58,
        gender: 'Male'
      },
      chief_complaint: 'Knee osteoarthritis'
    });

    // Upload lab results
    const labFile = await client.files.upload({
      patientId: patient.patient_id,
      file: fs.createReadStream('./lab_results.pdf'),
      fileType: 'labs'
    });

    // Wait for processing
    await client.files.waitForProcessing(labFile.file_id);

    // Generate comprehensive analysis
    const analysis = await client.analysis.generateComprehensive({
      patientId: patient.patient_id,
      includeSections: ['differential_diagnosis', 'regenerative_assessment']
    });

    // Generate protocol with AI optimization
    const protocol = await client.protocols.generate({
      patientId: patient.patient_id,
      schoolOfThought: 'ai_optimized',
      analysisId: analysis.analysis_id,
      includeEvidence: true
    });

    console.log(`Protocol generated: ${protocol.protocol_id}`);
    return protocol;

  } catch (error) {
    console.error('Error generating protocol:', error.message);
    throw error;
  }
}
```

### cURL Examples

#### Complete Workflow
```bash
# 1. Authenticate
TOKEN=$(curl -s -X POST https://api.regenpro.ai/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "doc@clinic.com", "password": "password"}' \
  | jq -r '.access_token')

# 2. Create patient
PATIENT=$(curl -s -X POST https://api.regenpro.ai/api/patients \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "demographics": {
      "name": "Test Patient",
      "age": 50,
      "gender": "Male"
    },
    "chief_complaint": "Joint pain"
  }')

PATIENT_ID=$(echo $PATIENT | jq -r '.data.patient_id')

# 3. Upload file
FILE_UPLOAD=$(curl -s -X POST https://api.regenpro.ai/api/files/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@./medical_report.pdf" \
  -F "patient_id=$PATIENT_ID" \
  -F "file_type=labs")

FILE_ID=$(echo $FILE_UPLOAD | jq -r '.data.file_id')

# 4. Wait for processing (check status)
while true; do
  STATUS=$(curl -s -H "Authorization: Bearer $TOKEN" \
    https://api.regenpro.ai/api/files/$FILE_ID/status \
    | jq -r '.data.processing_status')
  
  if [ "$STATUS" = "completed" ]; then
    break
  fi
  
  echo "Processing... ($STATUS)"
  sleep 5
done

# 5. Generate analysis
ANALYSIS=$(curl -s -X POST https://api.regenpro.ai/api/analysis/comprehensive \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"patient_id\": \"$PATIENT_ID\"}")

ANALYSIS_ID=$(echo $ANALYSIS | jq -r '.data.analysis_id')

# 6. Generate protocol
PROTOCOL=$(curl -s -X POST https://api.regenpro.ai/api/protocols/generate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"patient_id\": \"$PATIENT_ID\",
    \"school_of_thought\": \"traditional_autologous\",
    \"analysis_id\": \"$ANALYSIS_ID\",
    \"include_evidence\": true
  }")

PROTOCOL_ID=$(echo $PROTOCOL | jq -r '.data.protocol_id')

# 7. Export as PDF
curl -H "Authorization: Bearer $TOKEN" \
  "https://api.regenpro.ai/api/protocols/$PROTOCOL_ID/export?format=pdf" \
  -o "protocol_$PROTOCOL_ID.pdf"

echo "Protocol saved as protocol_$PROTOCOL_ID.pdf"
```

---

## Webhooks (Coming Soon)

### Event Types
- `patient.created`: New patient record created
- `file.uploaded`: File upload completed
- `file.processed`: File processing finished
- `analysis.completed`: AI analysis finished
- `protocol.generated`: Protocol generation completed
- `protocol.exported`: Protocol export requested

### Webhook Payload Example
```json
{
  "event": "protocol.generated",
  "data": {
    "protocol_id": "protocol_555ttt888",
    "patient_id": "pat_789abc123",
    "practitioner_id": "prac_123456",
    "school_of_thought": "traditional_autologous"
  },
  "timestamp": "2025-03-15T11:30:00Z",
  "webhook_id": "wh_abc123def456"
}
```

---

*API Documentation v1.0 - Last updated: March 2025*
*For technical support: api-support@regenpro.ai*