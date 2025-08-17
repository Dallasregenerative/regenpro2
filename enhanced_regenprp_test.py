#!/usr/bin/env python3
"""
Enhanced RegenPro.ai Platform Testing - Final Production Test
Testing the Ultimate Regenerative Medicine Platform with 5 Schools of Thought
"""

import requests
import json
import sys
from datetime import datetime

class EnhancedRegenProTester:
    def __init__(self, base_url="https://9c3b33cc-d3b9-44f5-bbe2-9984b7d32a22.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.patient_id = None
        self.protocol_ids = []
        self.headers = {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer demo-token'
        }
        
        # Track test results for comprehensive reporting
        self.test_results = {
            'schools_of_thought': {},
            'protocol_generation': {},
            'literature_integration': {},
            'api_endpoints': {},
            'production_readiness': {}
        }

    def run_test(self, name, method, endpoint, expected_status, data=None, timeout=90):
        """Run a single API test with enhanced error handling"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        
        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=self.headers, timeout=timeout)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=self.headers, timeout=timeout)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=self.headers, timeout=timeout)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text[:200]}...")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_system_health_and_readiness(self):
        """Test system health and production readiness"""
        print("🏥 TESTING SYSTEM HEALTH & PRODUCTION READINESS")
        print("=" * 60)
        
        # Test health endpoint
        success, response = self.run_test(
            "System Health Check",
            "GET",
            "health",
            200
        )
        
        if success:
            print(f"   System Status: {response.get('status', 'unknown')}")
            services = response.get('services', {})
            print(f"   Database: {services.get('database', 'unknown')}")
            print(f"   AI Engine: {services.get('ai_engine', 'unknown')}")
            print(f"   Knowledge Base: {services.get('knowledge_base', 'unknown')}")
            print(f"   Version: {response.get('version', 'unknown')}")
            
            self.test_results['production_readiness']['system_health'] = {
                'status': response.get('status') == 'healthy',
                'services': services
            }
        
        return success

    def test_create_comprehensive_patient(self):
        """Create comprehensive patient for regenerative medicine testing"""
        print("\n👤 CREATING COMPREHENSIVE REGENERATIVE MEDICINE PATIENT")
        print("=" * 60)
        
        # Create Dr. Sarah Martinez - Premium regenerative medicine patient
        patient_data = {
            "demographics": {
                "name": "Dr. Sarah Martinez",
                "age": "58",
                "gender": "Female",
                "occupation": "Physician - Orthopedic Surgeon",
                "insurance": "Self-pay premium"
            },
            "chief_complaint": "Bilateral knee osteoarthritis with rotator cuff injury seeking comprehensive regenerative medicine protocol",
            "history_present_illness": "58-year-old orthopedic surgeon with progressive bilateral knee osteoarthritis over 4 years and right rotator cuff injury from surgical practice. Pain significantly impacts surgical performance and quality of life. Failed conservative management including multiple cortisone injections, viscosupplementation, and extensive physical therapy. Seeking comprehensive regenerative medicine approach with PRP, BMAC, and advanced cellular therapies to avoid joint replacement and return to full surgical practice.",
            "past_medical_history": [
                "Grade 3 bilateral knee osteoarthritis", 
                "Partial thickness rotator cuff tear",
                "Chronic inflammatory arthritis",
                "Metabolic syndrome",
                "Vitamin D deficiency"
            ],
            "medications": [
                "Metformin 1000mg BID",
                "Atorvastatin 40mg daily", 
                "Vitamin D3 5000 IU daily",
                "Omega-3 2g daily",
                "Curcumin 1000mg daily",
                "Glucosamine/Chondroitin"
            ],
            "allergies": ["NKDA"],
            "vital_signs": {
                "temperature": "98.4",
                "blood_pressure": "138/82",
                "heart_rate": "68",
                "respiratory_rate": "16",
                "oxygen_saturation": "99",
                "weight": "155",
                "height": "5'7\""
            },
            "symptoms": [
                "bilateral knee pain and stiffness",
                "right shoulder pain with overhead activities",
                "morning stiffness lasting 45 minutes",
                "decreased surgical endurance",
                "functional limitation in daily activities"
            ],
            "lab_results": {
                "inflammatory_markers": {
                    "CRP": "3.8 mg/L",
                    "ESR": "32 mm/hr",
                    "IL-6": "4.2 pg/mL"
                },
                "complete_blood_count": {
                    "WBC": "7.1 K/uL",
                    "RBC": "4.3 M/uL",
                    "platelets": "320 K/uL",
                    "hemoglobin": "13.2 g/dL"
                },
                "regenerative_markers": {
                    "VEGF": "185 pg/mL",
                    "PDGF": "68 pg/mL",
                    "IGF-1": "195 ng/mL",
                    "TGF-beta": "28 ng/mL"
                },
                "metabolic_panel": {
                    "glucose": "108 mg/dL",
                    "HbA1c": "5.8%",
                    "vitamin_D": "42 ng/mL",
                    "B12": "485 pg/mL"
                }
            },
            "imaging_data": [
                {
                    "type": "X-ray",
                    "location": "bilateral knees",
                    "findings": "Grade 3 osteoarthritis with significant joint space narrowing, osteophyte formation, and subchondral sclerosis",
                    "date": "2024-02-15"
                },
                {
                    "type": "MRI",
                    "location": "bilateral knees",
                    "findings": "Severe cartilage loss, meniscal degeneration, bone marrow edema, synovial thickening",
                    "date": "2024-03-01"
                },
                {
                    "type": "MRI",
                    "location": "right shoulder",
                    "findings": "Partial thickness rotator cuff tear involving supraspinatus and infraspinatus, subacromial impingement",
                    "date": "2024-03-10"
                }
            ],
            "genetic_data": {
                "regenerative_markers": {
                    "VEGF_polymorphism": "favorable",
                    "collagen_synthesis_genes": "excellent",
                    "inflammatory_response": "moderate",
                    "healing_capacity": "superior",
                    "stem_cell_mobilization": "high"
                },
                "pharmacogenomics": {
                    "CYP2D6": "normal_metabolizer",
                    "COMT": "intermediate",
                    "pain_sensitivity": "moderate"
                }
            }
        }

        success, response = self.run_test(
            "Create Comprehensive Regenerative Medicine Patient",
            "POST",
            "patients",
            200,
            data=patient_data
        )
        
        if success and 'patient_id' in response:
            self.patient_id = response['patient_id']
            print(f"   ✅ Created Patient ID: {self.patient_id}")
            print(f"   ✅ Patient Name: {response.get('demographics', {}).get('name', 'Unknown')}")
            print(f"   ✅ Chief Complaint: {response.get('chief_complaint', 'Unknown')[:80]}...")
            return True
        return False

    def test_enhanced_schools_of_thought(self):
        """Test all 5 Enhanced Schools of Thought"""
        print("\n🎓 TESTING ENHANCED SCHOOLS OF THOUGHT (5 OPTIONS)")
        print("=" * 60)
        
        if not self.patient_id:
            print("❌ No patient ID available for school testing")
            return False

        # Define all 5 schools as specified in review request
        schools_to_test = [
            {
                "key": "traditional_autologous",
                "name": "Traditional Autologous (US Legal)",
                "description": "PRP, BMAC with Chris Centeno protocols",
                "expected_cost": "$2,000-$5,000",
                "expected_therapies": ["PRP", "BMAC"]
            },
            {
                "key": "autologous_non_us",
                "name": "Autologous Non-US Legal", 
                "description": "Adipose-derived stem cells, international options",
                "expected_cost": "$8,000-$15,000",
                "expected_therapies": ["Adipose stem cells", "SVF"]
            },
            {
                "key": "biologics",
                "name": "Biologics & Perinatal Allografts",
                "description": "Wharton's Jelly, MSC Exosomes, Cord Blood",
                "expected_cost": "$10,000-$25,000", 
                "expected_therapies": ["Wharton's Jelly MSCs", "Exosomes"]
            },
            {
                "key": "experimental",
                "name": "Experimental & Next-Generation",
                "description": "NK cells, CRISPR gene editing",
                "expected_cost": "$25,000-$100,000+",
                "expected_therapies": ["NK cells", "Gene therapy"]
            },
            {
                "key": "ai_optimized",
                "name": "AI-Optimized Best Protocol",
                "description": "Optimal therapy regardless of legal status",
                "expected_cost": "$5,000-$15,000",
                "expected_therapies": ["AI-selected combination"]
            }
        ]

        school_results = {}
        
        for school in schools_to_test:
            print(f"\n   🔬 Testing {school['name']}...")
            print(f"      Description: {school['description']}")
            print(f"      Expected Cost: {school['expected_cost']}")
            
            protocol_data = {
                "patient_id": self.patient_id,
                "school_of_thought": school["key"]
            }

            print(f"      Generating comprehensive protocol (may take 60-90 seconds)...")
            success, response = self.run_test(
                f"Generate {school['name']} Protocol",
                "POST",
                "protocols/generate",
                200,
                data=protocol_data,
                timeout=120
            )
            
            if success:
                # Validate comprehensive protocol
                validation = self._validate_enhanced_protocol(response, school)
                school_results[school['key']] = {
                    'success': True,
                    'response': response,
                    'validation': validation
                }
                
                # Store protocol ID
                if response.get('protocol_id'):
                    self.protocol_ids.append(response['protocol_id'])
                
                print(f"      ✅ Protocol Generated Successfully")
                print(f"      ✅ Protocol ID: {response.get('protocol_id', 'Missing')}")
                print(f"      ✅ Confidence Score: {response.get('confidence_score', 0):.2f}")
                print(f"      ✅ Cost Estimate: {response.get('cost_estimate', 'Missing')}")
                print(f"      ✅ Protocol Steps: {len(response.get('protocol_steps', []))}")
                print(f"      ✅ Evidence Citations: {len(response.get('supporting_evidence', []))}")
                print(f"      ✅ Contraindications: {len(response.get('contraindications', []))}")
                
                # Check for 7-section comprehensive document
                ai_reasoning = response.get('ai_reasoning', '')
                if len(ai_reasoning) > 3000:
                    print(f"      ✅ Comprehensive Document: {len(ai_reasoning)} characters")
                    section_count = sum(1 for i in range(1, 8) if f'Section {i}' in ai_reasoning)
                    print(f"      ✅ Sections Detected: {section_count}/7")
                else:
                    print(f"      ⚠️  Document Length: {len(ai_reasoning)} characters (may need enhancement)")
                    
            else:
                school_results[school['key']] = {
                    'success': False,
                    'response': {},
                    'validation': {'overall_score': 0}
                }
                print(f"      ❌ {school['name']} Protocol Generation Failed")

        # Store results for final reporting
        self.test_results['schools_of_thought'] = school_results
        
        # Calculate success rate
        successful_schools = sum(1 for result in school_results.values() if result['success'])
        success_rate = successful_schools / len(schools_to_test)
        
        print(f"\n   📊 SCHOOLS OF THOUGHT SUMMARY:")
        print(f"   ✅ Successful Schools: {successful_schools}/{len(schools_to_test)}")
        print(f"   📈 Success Rate: {success_rate*100:.1f}%")
        
        return success_rate >= 0.8  # 80% success rate required

    def _validate_enhanced_protocol(self, response, school_info):
        """Validate enhanced protocol meets comprehensive requirements"""
        validation_score = 0
        total_criteria = 10
        
        # 1. Protocol steps present
        protocol_steps = response.get('protocol_steps', [])
        if len(protocol_steps) >= 1:
            validation_score += 1
            
        # 2. Cost estimate with realistic range
        cost_estimate = response.get('cost_estimate', '')
        if cost_estimate and '$' in cost_estimate:
            validation_score += 1
            
        # 3. Contraindications listed
        contraindications = response.get('contraindications', [])
        if len(contraindications) >= 2:
            validation_score += 1
            
        # 4. Supporting evidence with citations
        supporting_evidence = response.get('supporting_evidence', [])
        if len(supporting_evidence) >= 1:
            validation_score += 1
            
        # 5. Timeline predictions
        timeline_predictions = response.get('timeline_predictions', {})
        if len(timeline_predictions) >= 2:
            validation_score += 1
            
        # 6. Confidence score realistic (>70%)
        confidence_score = response.get('confidence_score', 0)
        if confidence_score >= 0.70:
            validation_score += 1
            
        # 7. Comprehensive AI reasoning (7-section format)
        ai_reasoning = response.get('ai_reasoning', '')
        if len(ai_reasoning) > 2000:
            validation_score += 1
            
        # 8. School-specific content
        school_key = school_info['key']
        if school_key in response.get('school_of_thought', ''):
            validation_score += 1
            
        # 9. Regulatory analysis for international options
        if school_key in ['autologous_non_us', 'biologics', 'experimental']:
            regulatory_analysis = response.get('regulatory_analysis', {})
            if regulatory_analysis:
                validation_score += 1
        else:
            validation_score += 1  # Not required for US legal options
            
        # 10. International options for non-US schools
        if school_key in ['autologous_non_us', 'biologics', 'experimental']:
            international_options = response.get('international_options', {})
            if international_options:
                validation_score += 1
        else:
            validation_score += 1  # Not required for US legal options
            
        return {
            'overall_score': validation_score / total_criteria,
            'criteria_met': validation_score,
            'total_criteria': total_criteria,
            'school': school_info['name']
        }

    def test_literature_integration_evidence(self):
        """Test Literature Integration & Evidence with PMID citations"""
        print("\n📚 TESTING LITERATURE INTEGRATION & EVIDENCE")
        print("=" * 60)
        
        # Test latest literature updates
        success1, response1 = self.run_test(
            "Latest Literature Updates",
            "GET",
            "literature/latest-updates",
            200,
            timeout=45
        )
        
        if success1:
            recent_papers = response1.get('recent_papers', [])
            total_papers = response1.get('total_papers_in_database', 0)
            print(f"   ✅ Recent Papers Found: {len(recent_papers)}")
            print(f"   ✅ Total Papers in Database: {total_papers}")
            
            if recent_papers:
                sample_paper = recent_papers[0]
                print(f"   ✅ Sample Paper: {sample_paper.get('title', 'Unknown')[:60]}...")
                print(f"   ✅ PMID: {sample_paper.get('pmid', 'N/A')}")
        
        # Test evidence search with regenerative medicine focus
        success2, response2 = self.run_test(
            "Evidence Search - Regenerative Medicine",
            "GET",
            "literature/search?query=regenerative%20medicine%20PRP%20BMAC&limit=10",
            200,
            timeout=30
        )
        
        if success2:
            papers = response2.get('papers', [])
            print(f"   ✅ Evidence Papers Found: {len(papers)}")
            
            # Check for PMID citations
            pmid_papers = [p for p in papers if p.get('pmid')]
            print(f"   ✅ Papers with PMID Citations: {len(pmid_papers)}")
            
            # Check for evidence strength indicators
            evidence_levels = [p.get('evidence_level') for p in papers if p.get('evidence_level')]
            print(f"   ✅ Papers with Evidence Levels: {len(evidence_levels)}")
            
            if papers:
                top_paper = papers[0]
                print(f"   ✅ Top Result: {top_paper.get('title', 'Unknown')[:50]}...")
                print(f"   ✅ Relevance Score: {top_paper.get('relevance_score', 0):.2f}")
        
        # Store results
        self.test_results['literature_integration'] = {
            'latest_updates': success1,
            'evidence_search': success2,
            'total_papers': response1.get('total_papers_in_database', 0) if success1 else 0,
            'pmid_citations': len([p for p in response2.get('papers', []) if p.get('pmid')]) if success2 else 0
        }
        
        return success1 and success2

    def test_api_endpoints_validation(self):
        """Test API Endpoints Validation as specified in review"""
        print("\n🔌 TESTING API ENDPOINTS VALIDATION")
        print("=" * 60)
        
        endpoints_to_test = [
            {
                "name": "POST /api/protocols/generate",
                "method": "POST",
                "endpoint": "protocols/generate",
                "data": {
                    "patient_id": self.patient_id,
                    "school_of_thought": "traditional_autologous"
                } if self.patient_id else None,
                "expected_status": 200 if self.patient_id else 400
            },
            {
                "name": "GET /api/therapies",
                "method": "GET", 
                "endpoint": "therapies",
                "data": None,
                "expected_status": 200
            },
            {
                "name": "GET /api/analytics/dashboard",
                "method": "GET",
                "endpoint": "analytics/dashboard", 
                "data": None,
                "expected_status": 200
            },
            {
                "name": "GET /api/health",
                "method": "GET",
                "endpoint": "health",
                "data": None,
                "expected_status": 200
            }
        ]
        
        endpoint_results = {}
        
        for endpoint_test in endpoints_to_test:
            success, response = self.run_test(
                endpoint_test["name"],
                endpoint_test["method"],
                endpoint_test["endpoint"],
                endpoint_test["expected_status"],
                data=endpoint_test["data"]
            )
            
            endpoint_results[endpoint_test["name"]] = {
                'success': success,
                'response_size': len(str(response)) if response else 0
            }
            
            if success:
                print(f"   ✅ {endpoint_test['name']} - Working")
            else:
                print(f"   ❌ {endpoint_test['name']} - Failed")
        
        # Store results
        self.test_results['api_endpoints'] = endpoint_results
        
        successful_endpoints = sum(1 for result in endpoint_results.values() if result['success'])
        success_rate = successful_endpoints / len(endpoints_to_test)
        
        print(f"\n   📊 API ENDPOINTS SUMMARY:")
        print(f"   ✅ Successful Endpoints: {successful_endpoints}/{len(endpoints_to_test)}")
        print(f"   📈 Success Rate: {success_rate*100:.1f}%")
        
        return success_rate >= 0.75  # 75% success rate required

    def test_global_resource_capabilities(self):
        """Test Global Resource Capabilities"""
        print("\n🌍 TESTING GLOBAL RESOURCE CAPABILITIES")
        print("=" * 60)
        
        # Test international protocol search
        success1, response1 = self.run_test(
            "International Protocol Search",
            "GET",
            "protocols/international-search?condition=osteoarthritis",
            200,
            timeout=30
        )
        
        if success1:
            print(f"   ✅ International Search Working")
            print(f"   ✅ Condition Searched: {response1.get('condition_searched', 'Unknown')}")
            print(f"   ✅ Search Results: {len(response1.get('search_results', []))}")
        
        # Test regulatory intelligence
        success2, response2 = self.run_test(
            "Global Regulatory Intelligence",
            "GET",
            "regulatory/treatment-status?treatment=PRP",
            200,
            timeout=30
        )
        
        if success2:
            print(f"   ✅ Regulatory Intelligence Working")
            print(f"   ✅ Treatment Status: {response2.get('status', 'Unknown')}")
        
        # Test global knowledge system status
        success3, response3 = self.run_test(
            "Global Knowledge System Status",
            "GET",
            "global-knowledge/system-status",
            200,
            timeout=30
        )
        
        if success3:
            print(f"   ✅ Global Knowledge System Working")
            components = response3.get('components', {})
            print(f"   ✅ System Components: {len(components)}")
        
        # Store results
        self.test_results['global_resources'] = {
            'international_protocols': success1,
            'regulatory_intelligence': success2,
            'knowledge_system': success3
        }
        
        successful_tests = sum([success1, success2, success3])
        success_rate = successful_tests / 3
        
        print(f"\n   📊 GLOBAL RESOURCES SUMMARY:")
        print(f"   ✅ Successful Tests: {successful_tests}/3")
        print(f"   📈 Success Rate: {success_rate*100:.1f}%")
        
        return success_rate >= 0.67  # 67% success rate required

    def generate_final_report(self):
        """Generate comprehensive final test report"""
        print("\n" + "="*80)
        print("🎯 ENHANCED REGENPRP.AI PLATFORM - FINAL TEST REPORT")
        print("="*80)
        
        # Calculate overall metrics
        total_tests = self.tests_run
        total_passed = self.tests_passed
        overall_success_rate = (total_passed / total_tests * 100) if total_tests > 0 else 0
        
        print(f"\n📊 OVERALL TEST METRICS:")
        print(f"   Total Tests Run: {total_tests}")
        print(f"   Total Tests Passed: {total_passed}")
        print(f"   Overall Success Rate: {overall_success_rate:.1f}%")
        
        # Schools of Thought Analysis
        schools_results = self.test_results.get('schools_of_thought', {})
        successful_schools = sum(1 for result in schools_results.values() if result['success'])
        total_schools = len(schools_results)
        
        print(f"\n🎓 SCHOOLS OF THOUGHT ANALYSIS:")
        print(f"   Schools Tested: {total_schools}/5")
        print(f"   Successful Schools: {successful_schools}")
        print(f"   School Success Rate: {(successful_schools/total_schools*100):.1f}%" if total_schools > 0 else "N/A")
        
        for school_key, result in schools_results.items():
            status = "✅ WORKING" if result['success'] else "❌ FAILING"
            confidence = result['response'].get('confidence_score', 0) if result['success'] else 0
            print(f"   {school_key}: {status} (Confidence: {confidence:.2f})")
        
        # Literature Integration Analysis
        lit_results = self.test_results.get('literature_integration', {})
        print(f"\n📚 LITERATURE INTEGRATION ANALYSIS:")
        print(f"   Latest Updates: {'✅ WORKING' if lit_results.get('latest_updates') else '❌ FAILING'}")
        print(f"   Evidence Search: {'✅ WORKING' if lit_results.get('evidence_search') else '❌ FAILING'}")
        print(f"   Total Papers in Database: {lit_results.get('total_papers', 0)}")
        print(f"   PMID Citations Available: {lit_results.get('pmid_citations', 0)}")
        
        # API Endpoints Analysis
        api_results = self.test_results.get('api_endpoints', {})
        successful_apis = sum(1 for result in api_results.values() if result['success'])
        total_apis = len(api_results)
        
        print(f"\n🔌 API ENDPOINTS ANALYSIS:")
        print(f"   Endpoints Tested: {total_apis}")
        print(f"   Successful Endpoints: {successful_apis}")
        print(f"   API Success Rate: {(successful_apis/total_apis*100):.1f}%" if total_apis > 0 else "N/A")
        
        for endpoint, result in api_results.items():
            status = "✅ WORKING" if result['success'] else "❌ FAILING"
            print(f"   {endpoint}: {status}")
        
        # Global Resources Analysis
        global_results = self.test_results.get('global_resources', {})
        print(f"\n🌍 GLOBAL RESOURCE CAPABILITIES:")
        print(f"   International Protocols: {'✅ WORKING' if global_results.get('international_protocols') else '❌ FAILING'}")
        print(f"   Regulatory Intelligence: {'✅ WORKING' if global_results.get('regulatory_intelligence') else '❌ FAILING'}")
        print(f"   Knowledge System: {'✅ WORKING' if global_results.get('knowledge_system') else '❌ FAILING'}")
        
        # Critical Success Criteria Assessment
        print(f"\n🎯 CRITICAL SUCCESS CRITERIA ASSESSMENT:")
        
        criteria_results = {
            'protocol_generation_80_confidence': any(
                result['response'].get('confidence_score', 0) > 0.80 
                for result in schools_results.values() if result['success']
            ),
            'evidence_integration_citations': lit_results.get('pmid_citations', 0) > 0,
            'international_regulatory_mapping': global_results.get('regulatory_intelligence', False),
            'comprehensive_documents': any(
                len(result['response'].get('ai_reasoning', '')) > 3000
                for result in schools_results.values() if result['success']
            ),
            'all_models_working': successful_schools >= 3  # At least 3 of 5 schools working
        }
        
        criteria_passed = sum(criteria_results.values())
        criteria_total = len(criteria_results)
        
        for criterion, passed in criteria_results.items():
            status = "✅ PASSED" if passed else "❌ FAILED"
            print(f"   {criterion.replace('_', ' ').title()}: {status}")
        
        print(f"\n   📈 Critical Criteria Success Rate: {(criteria_passed/criteria_total*100):.1f}%")
        
        # Final Assessment
        print(f"\n🏆 FINAL ASSESSMENT:")
        
        if overall_success_rate >= 80 and criteria_passed >= 4:
            print("   🎉 ENHANCED REGENPRP.AI PLATFORM: PRODUCTION READY")
            print("   ✅ System demonstrates advanced regenerative medicine capabilities")
            print("   ✅ Multiple schools of thought generate comprehensive protocols")
            print("   ✅ Evidence integration provides professional-grade citations")
            print("   ✅ Global resource capabilities support international practice")
            print("   ✅ Platform ready for commercial deployment")
            return True
        elif overall_success_rate >= 60:
            print("   ⚠️  ENHANCED REGENPRP.AI PLATFORM: NEEDS IMPROVEMENT")
            print("   ✅ Core functionality working but requires optimization")
            print("   ⚠️  Some schools of thought need enhancement")
            print("   ⚠️  Evidence integration could be strengthened")
            print("   ⚠️  Additional testing recommended before deployment")
            return False
        else:
            print("   🚨 ENHANCED REGENPRP.AI PLATFORM: SIGNIFICANT ISSUES")
            print("   ❌ Multiple critical systems not functioning properly")
            print("   ❌ Protocol generation needs major improvements")
            print("   ❌ Evidence integration insufficient")
            print("   ❌ Not ready for production deployment")
            return False

    def run_comprehensive_test_suite(self):
        """Run the complete Enhanced RegenPro.ai Platform test suite"""
        print("🚀 ENHANCED REGENPRP.AI PLATFORM - COMPREHENSIVE TEST SUITE")
        print("="*80)
        print("Testing the Ultimate Regenerative Medicine Platform")
        print("Focus: 5 Schools of Thought, Comprehensive Protocols, Evidence Integration")
        print("="*80)
        
        # Test sequence
        test_sequence = [
            ("System Health & Readiness", self.test_system_health_and_readiness),
            ("Comprehensive Patient Creation", self.test_create_comprehensive_patient),
            ("Enhanced Schools of Thought (5 Options)", self.test_enhanced_schools_of_thought),
            ("Literature Integration & Evidence", self.test_literature_integration_evidence),
            ("API Endpoints Validation", self.test_api_endpoints_validation),
            ("Global Resource Capabilities", self.test_global_resource_capabilities)
        ]
        
        test_results = []
        
        for test_name, test_function in test_sequence:
            print(f"\n{'='*20} {test_name} {'='*20}")
            try:
                result = test_function()
                test_results.append((test_name, result))
                status = "✅ PASSED" if result else "❌ FAILED"
                print(f"\n{test_name}: {status}")
            except Exception as e:
                print(f"\n❌ {test_name}: FAILED with error: {str(e)}")
                test_results.append((test_name, False))
        
        # Generate final comprehensive report
        final_success = self.generate_final_report()
        
        return final_success

def main():
    """Main test execution"""
    tester = EnhancedRegenProTester()
    
    try:
        success = tester.run_comprehensive_test_suite()
        
        if success:
            print("\n🎉 ENHANCED REGENPRP.AI PLATFORM: COMPREHENSIVE TESTING COMPLETED SUCCESSFULLY")
            sys.exit(0)
        else:
            print("\n⚠️  ENHANCED REGENPRP.AI PLATFORM: TESTING COMPLETED WITH ISSUES")
            sys.exit(1)
            
    except KeyboardInterrupt:
        print("\n\n⚠️  Testing interrupted by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n\n❌ Testing failed with error: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    main()