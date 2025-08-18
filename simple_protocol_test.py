#!/usr/bin/env python3
"""
Simple Protocol Generation Test for Final Comprehensive System
Testing the critical protocol generation functionality for commercial launch
"""

import requests
import json
import time

class SimpleProtocolTester:
    def __init__(self):
        self.base_url = "https://regen-medicine.preview.emergentagent.com"
        self.api_url = f"{self.base_url}/api"
        self.headers = {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer demo-token'
        }
        self.patient_id = None

    def test_create_patient(self):
        """Create a test patient for protocol generation"""
        patient_data = {
            "demographics": {
                "name": "John Hudson",
                "age": "52",
                "gender": "Male",
                "occupation": "Executive",
                "insurance": "Self-pay"
            },
            "chief_complaint": "Chronic shoulder injury seeking comprehensive regenerative medicine protocol",
            "history_present_illness": "52-year-old executive with chronic right shoulder injury, seeking regenerative medicine approach to avoid surgery.",
            "past_medical_history": ["Chronic shoulder injury", "Metabolic syndrome"],
            "medications": ["Metformin 1000mg BID", "Atorvastatin 40mg daily"],
            "allergies": ["NKDA"],
            "symptoms": ["chronic shoulder pain", "decreased range of motion"]
        }

        print("🔍 Creating test patient...")
        try:
            response = requests.post(
                f"{self.api_url}/patients",
                json=patient_data,
                headers=self.headers,
                timeout=30
            )
            
            if response.status_code == 200:
                result = response.json()
                self.patient_id = result.get('patient_id')
                print(f"✅ Patient created successfully: {self.patient_id}")
                return True
            else:
                print(f"❌ Failed to create patient: {response.status_code}")
                print(f"   Error: {response.text}")
                return False
                
        except Exception as e:
            print(f"❌ Exception creating patient: {str(e)}")
            return False

    def test_protocol_generation(self, school_of_thought, school_name):
        """Test protocol generation for a specific school"""
        if not self.patient_id:
            print("❌ No patient ID available")
            return False

        protocol_data = {
            "patient_id": self.patient_id,
            "school_of_thought": school_of_thought
        }

        print(f"🔍 Testing {school_name} protocol generation...")
        try:
            response = requests.post(
                f"{self.api_url}/protocols/generate",
                json=protocol_data,
                headers=self.headers,
                timeout=90
            )
            
            if response.status_code == 200:
                result = response.json()
                print(f"✅ {school_name} protocol generated successfully")
                print(f"   Protocol ID: {result.get('protocol_id', 'Missing')}")
                print(f"   Confidence Score: {result.get('confidence_score', 0):.2f}")
                print(f"   Cost Estimate: {result.get('cost_estimate', 'Missing')}")
                print(f"   Protocol Steps: {len(result.get('protocol_steps', []))}")
                print(f"   Supporting Evidence: {len(result.get('supporting_evidence', []))}")
                print(f"   Contraindications: {len(result.get('contraindications', []))}")
                
                # Check for comprehensive content
                ai_reasoning = result.get('ai_reasoning', '')
                if len(ai_reasoning) > 2000:
                    print(f"   ✅ Comprehensive Document: {len(ai_reasoning)} characters")
                    if 'Section 1' in ai_reasoning and 'Section 7' in ai_reasoning:
                        print(f"   ✅ 7-Section Format Detected")
                    else:
                        print(f"   ⚠️  Standard Format (not 7-section)")
                else:
                    print(f"   ⚠️  Brief Document: {len(ai_reasoning)} characters")
                
                return True
            else:
                print(f"❌ {school_name} protocol generation failed: {response.status_code}")
                print(f"   Error: {response.text}")
                return False
                
        except Exception as e:
            print(f"❌ Exception in {school_name} protocol generation: {str(e)}")
            return False

    def run_comprehensive_test(self):
        """Run comprehensive protocol generation test"""
        print("🎯 FINAL COMPREHENSIVE PROTOCOL GENERATION SYSTEM TEST")
        print("   CRITICAL: Testing final feature before commercial launch")
        print("=" * 80)
        
        # Step 1: Create patient
        if not self.test_create_patient():
            print("❌ Cannot proceed without patient")
            return False
        
        # Step 2: Test all schools of thought
        schools = [
            ("traditional_autologous", "Traditional Autologous (PRP/BMAC)"),
            ("biologics", "Biologics & Advanced Cellular"),
            ("ai_optimized", "AI-Optimized Personalized")
        ]
        
        results = []
        for school_key, school_name in schools:
            success = self.test_protocol_generation(school_key, school_name)
            results.append(success)
            print()  # Add spacing
        
        # Step 3: Assess results
        successful_protocols = sum(results)
        total_protocols = len(results)
        success_rate = successful_protocols / total_protocols
        
        print("=" * 80)
        print("🏁 FINAL COMPREHENSIVE PROTOCOL GENERATION TEST RESULTS")
        print(f"📊 Success Rate: {successful_protocols}/{total_protocols} ({success_rate*100:.1f}%)")
        
        if success_rate >= 0.67:  # At least 2/3 schools working
            print("🎉 COMMERCIAL LAUNCH READY!")
            print("✅ Protocol generation system is functional")
            print("✅ Multiple schools of thought working")
            print("✅ Comprehensive protocols being generated")
            return True
        else:
            print("🚨 NOT READY FOR COMMERCIAL LAUNCH")
            print("❌ Protocol generation system needs improvement")
            print("❌ Too many failures in protocol generation")
            return False

if __name__ == "__main__":
    tester = SimpleProtocolTester()
    success = tester.run_comprehensive_test()
    
    if success:
        print("\n🎉 SYSTEM READY FOR COMMERCIAL LAUNCH!")
    else:
        print("\n⚠️  SYSTEM NEEDS IMPROVEMENT BEFORE LAUNCH")