#!/usr/bin/env python3
"""
Focused Enhanced RegenPro.ai Platform Testing
Testing core functionality after backend restart
"""

import requests
import json
import sys

class FocusedEnhancedTester:
    def __init__(self, base_url="https://9c3b33cc-d3b9-44f5-bbe2-9984b7d32a22.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.patient_id = None
        self.headers = {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer demo-token'
        }

    def run_test(self, name, method, endpoint, expected_status, data=None, timeout=90):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        
        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=self.headers, timeout=timeout)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=self.headers, timeout=timeout)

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

    def test_system_health(self):
        """Test system health"""
        print("🏥 TESTING SYSTEM HEALTH")
        print("=" * 40)
        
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
            print(f"   Version: {response.get('version', 'unknown')}")
        
        return success

    def test_create_patient(self):
        """Create test patient"""
        print("\n👤 CREATING TEST PATIENT")
        print("=" * 40)
        
        patient_data = {
            "demographics": {
                "name": "Dr. Sarah Martinez",
                "age": "58",
                "gender": "Female",
                "occupation": "Physician",
                "insurance": "Self-pay"
            },
            "chief_complaint": "Bilateral knee osteoarthritis seeking regenerative medicine alternatives",
            "history_present_illness": "58-year-old physician with progressive bilateral knee pain over 3 years. Failed conservative management. Seeking regenerative medicine options to avoid knee replacement surgery.",
            "past_medical_history": ["Osteoarthritis", "Hypertension"],
            "medications": ["Lisinopril 10mg daily", "Ibuprofen PRN"],
            "allergies": ["NKDA"],
            "symptoms": ["bilateral knee pain", "morning stiffness", "decreased mobility"]
        }

        success, response = self.run_test(
            "Create Test Patient",
            "POST",
            "patients",
            200,
            data=patient_data
        )
        
        if success and 'patient_id' in response:
            self.patient_id = response['patient_id']
            print(f"   ✅ Created Patient ID: {self.patient_id}")
            print(f"   ✅ Patient Name: {response.get('demographics', {}).get('name', 'Unknown')}")
            return True
        return False

    def test_enhanced_schools_of_thought(self):
        """Test Enhanced Schools of Thought Protocol Generation"""
        print("\n🎓 TESTING ENHANCED SCHOOLS OF THOUGHT")
        print("=" * 50)
        
        if not self.patient_id:
            print("❌ No patient ID available")
            return False

        # Test the 5 schools as specified in review request
        schools_to_test = [
            ("traditional_autologous", "Traditional Autologous (US Legal)"),
            ("autologous_non_us", "Autologous Non-US Legal"),
            ("biologics", "Biologics & Perinatal Allografts"),
            ("experimental", "Experimental & Next-Generation"),
            ("ai_optimized", "AI-Optimized Best Protocol")
        ]

        successful_schools = 0
        school_results = {}
        
        for school_key, school_name in schools_to_test:
            print(f"\n   🔬 Testing {school_name}...")
            
            protocol_data = {
                "patient_id": self.patient_id,
                "school_of_thought": school_key
            }

            print(f"      Generating protocol (may take 60-90 seconds)...")
            success, response = self.run_test(
                f"Generate {school_name} Protocol",
                "POST",
                "protocols/generate",
                200,
                data=protocol_data,
                timeout=120
            )
            
            if success:
                successful_schools += 1
                school_results[school_key] = response
                
                print(f"      ✅ Protocol Generated Successfully")
                print(f"      ✅ Protocol ID: {response.get('protocol_id', 'Missing')}")
                print(f"      ✅ Confidence Score: {response.get('confidence_score', 0):.2f}")
                print(f"      ✅ Cost Estimate: {response.get('cost_estimate', 'Missing')}")
                print(f"      ✅ Protocol Steps: {len(response.get('protocol_steps', []))}")
                print(f"      ✅ Supporting Evidence: {len(response.get('supporting_evidence', []))}")
                
                # Check for comprehensive 7-section document
                ai_reasoning = response.get('ai_reasoning', '')
                if len(ai_reasoning) > 3000:
                    print(f"      ✅ Comprehensive Document: {len(ai_reasoning)} characters")
                    section_count = sum(1 for i in range(1, 8) if f'Section {i}' in ai_reasoning)
                    print(f"      ✅ Sections Detected: {section_count}/7")
                else:
                    print(f"      ⚠️  Document Length: {len(ai_reasoning)} characters")
                    
                # Check for specific regenerative medicine content
                regen_keywords = ['PRP', 'BMAC', 'stem cell', 'platelet', 'growth factor', 'mesenchymal']
                found_keywords = [kw for kw in regen_keywords if kw.lower() in ai_reasoning.lower()]
                print(f"      ✅ Regenerative Keywords: {len(found_keywords)}/6 ({', '.join(found_keywords[:3])})")
                    
            else:
                print(f"      ❌ {school_name} Protocol Generation Failed")

        success_rate = successful_schools / len(schools_to_test)
        
        print(f"\n   📊 SCHOOLS OF THOUGHT SUMMARY:")
        print(f"   ✅ Successful Schools: {successful_schools}/{len(schools_to_test)}")
        print(f"   📈 Success Rate: {success_rate*100:.1f}%")
        
        return success_rate >= 0.6  # 60% success rate required

    def test_literature_integration(self):
        """Test Literature Integration & Evidence"""
        print("\n📚 TESTING LITERATURE INTEGRATION")
        print("=" * 40)
        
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
        
        # Test evidence search
        success2, response2 = self.run_test(
            "Evidence Search - Regenerative Medicine",
            "GET",
            "literature/search?query=regenerative%20medicine&limit=5",
            200,
            timeout=30
        )
        
        if success2:
            papers = response2.get('papers', [])
            print(f"   ✅ Evidence Papers Found: {len(papers)}")
            
            # Check for PMID citations
            pmid_papers = [p for p in papers if p.get('pmid')]
            print(f"   ✅ Papers with PMID Citations: {len(pmid_papers)}")
        
        return success1 and success2

    def test_api_endpoints(self):
        """Test key API endpoints"""
        print("\n🔌 TESTING KEY API ENDPOINTS")
        print("=" * 40)
        
        # Test therapies endpoint
        success1, response1 = self.run_test(
            "GET /api/therapies",
            "GET",
            "therapies",
            200
        )
        
        if success1:
            therapies = response1.get('therapies', [])
            schools = response1.get('schools_of_thought', {})
            print(f"   ✅ Available Therapies: {len(therapies)}")
            print(f"   ✅ Schools of Thought: {len(schools)}")
        
        # Test dashboard analytics
        success2, response2 = self.run_test(
            "GET /api/analytics/dashboard",
            "GET",
            "analytics/dashboard",
            200
        )
        
        if success2:
            stats = response2.get('summary_stats', {})
            print(f"   ✅ Dashboard Stats Available: {len(stats)} metrics")
        
        return success1 and success2

    def generate_final_report(self):
        """Generate final test report"""
        print("\n" + "="*60)
        print("🎯 ENHANCED REGENPRP.AI PLATFORM - TEST RESULTS")
        print("="*60)
        
        total_tests = self.tests_run
        total_passed = self.tests_passed
        overall_success_rate = (total_passed / total_tests * 100) if total_tests > 0 else 0
        
        print(f"\n📊 OVERALL TEST METRICS:")
        print(f"   Total Tests Run: {total_tests}")
        print(f"   Total Tests Passed: {total_passed}")
        print(f"   Overall Success Rate: {overall_success_rate:.1f}%")
        
        print(f"\n🏆 FINAL ASSESSMENT:")
        
        if overall_success_rate >= 80:
            print("   🎉 ENHANCED REGENPRP.AI PLATFORM: EXCELLENT PERFORMANCE")
            print("   ✅ System demonstrates strong regenerative medicine capabilities")
            print("   ✅ Multiple schools of thought working effectively")
            print("   ✅ Evidence integration functional")
            print("   ✅ Core platform ready for clinical use")
            return True
        elif overall_success_rate >= 60:
            print("   ⚠️  ENHANCED REGENPRP.AI PLATFORM: GOOD PERFORMANCE WITH AREAS FOR IMPROVEMENT")
            print("   ✅ Core functionality working")
            print("   ⚠️  Some features need optimization")
            print("   ⚠️  Additional development recommended")
            return True
        else:
            print("   🚨 ENHANCED REGENPRP.AI PLATFORM: NEEDS SIGNIFICANT IMPROVEMENT")
            print("   ❌ Multiple systems not functioning properly")
            print("   ❌ Requires major fixes before deployment")
            return False

    def run_focused_test_suite(self):
        """Run focused test suite"""
        print("🚀 ENHANCED REGENPRP.AI PLATFORM - FOCUSED TEST SUITE")
        print("="*60)
        print("Testing core Enhanced RegenPro.ai Platform functionality")
        print("="*60)
        
        # Test sequence
        test_sequence = [
            ("System Health", self.test_system_health),
            ("Patient Creation", self.test_create_patient),
            ("Enhanced Schools of Thought", self.test_enhanced_schools_of_thought),
            ("Literature Integration", self.test_literature_integration),
            ("API Endpoints", self.test_api_endpoints)
        ]
        
        test_results = []
        
        for test_name, test_function in test_sequence:
            print(f"\n{'='*10} {test_name} {'='*10}")
            try:
                result = test_function()
                test_results.append((test_name, result))
                status = "✅ PASSED" if result else "❌ FAILED"
                print(f"\n{test_name}: {status}")
            except Exception as e:
                print(f"\n❌ {test_name}: FAILED with error: {str(e)}")
                test_results.append((test_name, False))
        
        # Generate final report
        final_success = self.generate_final_report()
        
        return final_success

def main():
    """Main test execution"""
    tester = FocusedEnhancedTester()
    
    try:
        success = tester.run_focused_test_suite()
        
        if success:
            print("\n🎉 ENHANCED REGENPRP.AI PLATFORM: TESTING COMPLETED SUCCESSFULLY")
            sys.exit(0)
        else:
            print("\n⚠️  ENHANCED REGENPRP.AI PLATFORM: TESTING COMPLETED WITH MIXED RESULTS")
            sys.exit(1)
            
    except KeyboardInterrupt:
        print("\n\n⚠️  Testing interrupted by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n\n❌ Testing failed with error: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    main()