#!/usr/bin/env python3
"""
CRITICAL TEST: Austin C Crowder AI Analysis with Timeout Protection
Focus: Testing the enhanced AI analysis with timeout protection and graceful degradation
"""

import requests
import time
import json
import sys

class AustinTimeoutTester:
    def __init__(self):
        self.base_url = "https://regen-medicine.preview.emergentagent.com"
        self.api_url = f"{self.base_url}/api"
        self.headers = {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer demo-token'
        }
        # Specific Austin C Crowder patient ID from review request
        self.austin_id = "e3a27907-2959-4c37-a822-36f8de2d0d5d"

    def test_austin_timeout_protection(self):
        """CRITICAL TEST: Austin C Crowder AI Analysis with Timeout Protection"""
        print("🎯 CRITICAL TEST: Austin C Crowder AI Analysis with Timeout Protection")
        print(f"   Patient ID: {self.austin_id}")
        print("   FOCUS: Testing timeout protection and enhanced fallback analysis")
        print("   EXPECTED: Complete within 35 seconds (30s LLM timeout + 5s processing)")
        print("   EXPECTED: Comprehensive analysis even if LLM fails")
        print()

        # First, verify the patient exists
        print("Step 1: Verifying Austin C Crowder patient exists...")
        try:
            response = requests.get(
                f"{self.api_url}/patients/{self.austin_id}",
                headers=self.headers,
                timeout=10
            )
            
            if response.status_code == 200:
                patient_data = response.json()
                patient_name = patient_data.get('demographics', {}).get('name', 'Unknown')
                print(f"   ✅ Patient found: {patient_name}")
                print(f"   Chief Complaint: {patient_data.get('chief_complaint', 'Unknown')[:80]}...")
            else:
                print(f"   ❌ Patient not found: {response.status_code}")
                return False
        except Exception as e:
            print(f"   ❌ Error retrieving patient: {str(e)}")
            return False

        print()
        print("Step 2: Testing AI Analysis with Timeout Protection...")
        
        # Record start time for timeout testing
        start_time = time.time()
        
        try:
            response = requests.post(
                f"{self.api_url}/patients/{self.austin_id}/analyze",
                json={},
                headers=self.headers,
                timeout=40  # Allow 40 seconds to test the 35-second requirement
            )
            
            end_time = time.time()
            duration = end_time - start_time
            
            print(f"   ⏱️  Analysis Duration: {duration:.2f} seconds")
            
            # CRITICAL VALIDATION 1: Timeout Protection
            if duration > 35:
                print(f"   ❌ TIMEOUT FAILURE: Analysis took {duration:.2f}s (should be ≤35s)")
                return False
            else:
                print(f"   ✅ TIMEOUT SUCCESS: Analysis completed in {duration:.2f}s (≤35s requirement met)")
            
            # CRITICAL VALIDATION 2: HTTP Status
            if response.status_code != 200:
                print(f"   ❌ HTTP FAILURE: Expected 200, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error details: {error_data}")
                except:
                    print(f"   Error text: {response.text}")
                return False
            else:
                print(f"   ✅ HTTP SUCCESS: Status 200 OK")
            
            # Parse response
            try:
                analysis_data = response.json()
            except Exception as e:
                print(f"   ❌ JSON PARSE FAILURE: {str(e)}")
                return False
            
            # CRITICAL VALIDATION 3: Response Structure
            diagnostic_results = analysis_data.get('diagnostic_results', [])
            analysis_summary = analysis_data.get('analysis_summary', '')
            confidence_score = analysis_data.get('confidence_score', 0)
            primary_conditions = analysis_data.get('primary_conditions', [])
            recommended_therapies = analysis_data.get('recommended_therapies', [])
            safety_considerations = analysis_data.get('safety_considerations', [])
            regenerative_targets = analysis_data.get('regenerative_targets', [])
            
            print()
            print("Step 3: Validating Response Structure...")
            print(f"   📊 Response Structure:")
            print(f"      Diagnostic Results: {len(diagnostic_results)}")
            print(f"      Analysis Summary Length: {len(str(analysis_summary))} characters")
            print(f"      Confidence Score: {confidence_score:.2f}")
            print(f"      Primary Conditions: {len(primary_conditions)}")
            print(f"      Recommended Therapies: {len(recommended_therapies)}")
            print(f"      Safety Considerations: {len(safety_considerations)}")
            print(f"      Regenerative Targets: {len(regenerative_targets)}")
            
            # CRITICAL VALIDATION 4: Comprehensive Analysis Content
            if not analysis_summary or len(str(analysis_summary)) < 200:
                print("   ❌ CONTENT FAILURE: analysis_summary is insufficient or empty")
                return False
            else:
                print("   ✅ CONTENT SUCCESS: analysis_summary contains comprehensive content")
            
            print()
            print("Step 4: Validating Regenerative Medicine Content...")
            
            # CRITICAL VALIDATION 5: Specific PRP/Stem Cell Recommendations
            analysis_text = str(analysis_summary).lower()
            therapy_text = str(recommended_therapies).lower()
            combined_text = analysis_text + " " + therapy_text
            
            prp_keywords = ['prp', 'platelet-rich plasma', 'platelet rich plasma']
            stem_cell_keywords = ['stem cell', 'mesenchymal', 'bmac', 'bone marrow']
            regenerative_keywords = ['regenerative', 'therapy', 'treatment', 'injection']
            
            prp_found = any(kw in combined_text for kw in prp_keywords)
            stem_cell_found = any(kw in combined_text for kw in stem_cell_keywords)
            regenerative_found = any(kw in combined_text for kw in regenerative_keywords)
            
            print(f"   🔍 Regenerative Medicine Content Analysis:")
            print(f"      PRP References: {'✅' if prp_found else '❌'}")
            print(f"      Stem Cell References: {'✅' if stem_cell_found else '❌'}")
            print(f"      Regenerative Therapy References: {'✅' if regenerative_found else '❌'}")
            
            if not (prp_found or stem_cell_found):
                print("   ❌ REGENERATIVE FAILURE: Missing specific PRP/stem cell recommendations")
                return False
            else:
                print("   ✅ REGENERATIVE SUCCESS: Contains specific regenerative medicine recommendations")
            
            print()
            print("Step 5: Validating Clinical Quality...")
            
            # CRITICAL VALIDATION 6: Confidence Scores and Safety Considerations
            if confidence_score <= 0 or confidence_score > 1:
                print(f"   ❌ CONFIDENCE FAILURE: Invalid confidence score {confidence_score}")
                return False
            else:
                print(f"   ✅ CONFIDENCE SUCCESS: Valid confidence score {confidence_score:.2f}")
            
            if not safety_considerations or len(safety_considerations) == 0:
                print("   ❌ SAFETY FAILURE: Missing safety considerations")
                return False
            else:
                print(f"   ✅ SAFETY SUCCESS: {len(safety_considerations)} safety considerations provided")
                for i, consideration in enumerate(safety_considerations[:3]):
                    print(f"      • {consideration}")
            
            # CRITICAL VALIDATION 7: Diagnostic Results Quality
            if not diagnostic_results or len(diagnostic_results) == 0:
                print("   ❌ DIAGNOSTIC FAILURE: No diagnostic results generated")
                return False
            
            valid_diagnoses = 0
            print(f"   📋 Diagnostic Results Analysis:")
            for i, result in enumerate(diagnostic_results[:3]):
                diagnosis = result.get('diagnosis', '')
                confidence = result.get('confidence_score', 0)
                reasoning = result.get('reasoning', '')
                regenerative_targets_result = result.get('regenerative_targets', [])
                
                if diagnosis and confidence > 0 and reasoning:
                    valid_diagnoses += 1
                    print(f"      ✅ Diagnosis {i+1}: {diagnosis[:50]}... (confidence: {confidence:.2f})")
                    if regenerative_targets_result:
                        print(f"         Regenerative targets: {len(regenerative_targets_result)}")
                else:
                    print(f"      ❌ Diagnosis {i+1}: Incomplete or invalid")
            
            if valid_diagnoses == 0:
                print("   ❌ DIAGNOSTIC FAILURE: No valid diagnostic results")
                return False
            else:
                print(f"   ✅ DIAGNOSTIC SUCCESS: {valid_diagnoses} valid diagnostic results")
            
            print()
            print("Step 6: Validating Enhanced Fallback Quality...")
            
            # CRITICAL VALIDATION 8: Enhanced Fallback Quality Check
            fallback_indicators = [
                'clinical assessment',
                'regenerative medicine analysis',
                'recommended',
                'protocol',
                'success rate',
                'timeline'
            ]
            
            fallback_quality = sum(1 for indicator in fallback_indicators if indicator in analysis_text)
            print(f"   📈 Fallback Quality Score: {fallback_quality}/{len(fallback_indicators)}")
            
            if fallback_quality < 3:
                print("   ❌ FALLBACK FAILURE: Analysis lacks comprehensive clinical reasoning")
                return False
            else:
                print("   ✅ FALLBACK SUCCESS: Enhanced fallback provides comprehensive analysis")
            
            # CRITICAL VALIDATION 9: Austin C Crowder Shoulder Pain Specificity
            shoulder_keywords = ['shoulder', 'rotator cuff', 'impingement', 'joint', 'pain']
            shoulder_mentions = sum(1 for kw in shoulder_keywords if kw in combined_text)
            
            if shoulder_mentions < 2:
                print(f"   ❌ SPECIFICITY FAILURE: Insufficient shoulder pain analysis ({shoulder_mentions} mentions)")
                return False
            else:
                print(f"   ✅ SPECIFICITY SUCCESS: Shoulder pain case properly analyzed ({shoulder_mentions} mentions)")
            
            print()
            print("Step 7: Final Validation Summary...")
            
            # FINAL VALIDATION SUMMARY
            validation_criteria = {
                'timeout_protection': duration <= 35,
                'http_success': response.status_code == 200,
                'comprehensive_analysis': len(str(analysis_summary)) >= 200,
                'regenerative_recommendations': prp_found or stem_cell_found,
                'valid_confidence': 0 < confidence_score <= 1,
                'safety_considerations': len(safety_considerations) > 0,
                'diagnostic_results': valid_diagnoses > 0,
                'fallback_quality': fallback_quality >= 3,
                'shoulder_specificity': shoulder_mentions >= 2
            }
            
            passed_criteria = sum(validation_criteria.values())
            total_criteria = len(validation_criteria)
            success_rate = passed_criteria / total_criteria
            
            print(f"   📊 FINAL VALIDATION: {passed_criteria}/{total_criteria} criteria passed ({success_rate*100:.1f}%)")
            print()
            
            for criterion, passed in validation_criteria.items():
                status = "✅" if passed else "❌"
                print(f"      {status} {criterion.replace('_', ' ').title()}")
            
            print()
            if success_rate >= 0.875:  # 8/9 criteria must pass (87.5%)
                print("   🎉 AUSTIN C CROWDER TIMEOUT PROTECTION TEST: PASSED")
                print("   ✅ Timeout protection working correctly")
                print("   ✅ Enhanced fallback analysis functional")
                print("   ✅ Comprehensive regenerative medicine analysis")
                print("   ✅ Production-blocking issue resolved")
                return True
            else:
                print("   ❌ AUSTIN C CROWDER TIMEOUT PROTECTION TEST: FAILED")
                print(f"   ❌ Only {passed_criteria}/{total_criteria} criteria met")
                return False
                
        except requests.exceptions.Timeout:
            end_time = time.time()
            duration = end_time - start_time
            print(f"   ❌ REQUEST TIMEOUT: Analysis timed out after {duration:.2f}s")
            print("   ❌ This indicates the timeout protection is not working")
            return False
            
        except Exception as e:
            end_time = time.time()
            duration = end_time - start_time
            print(f"   ❌ UNEXPECTED ERROR after {duration:.2f}s: {str(e)}")
            return False

def main():
    print("=" * 80)
    print("AUSTIN C CROWDER TIMEOUT PROTECTION TEST")
    print("=" * 80)
    print()
    
    tester = AustinTimeoutTester()
    success = tester.test_austin_timeout_protection()
    
    print()
    print("=" * 80)
    if success:
        print("🎉 TEST RESULT: SUCCESS")
        print("✅ Austin C Crowder AI analysis with timeout protection is working correctly")
        print("✅ Enhanced fallback analysis provides comprehensive clinical reasoning")
        print("✅ Production-blocking hanging issue has been resolved")
        sys.exit(0)
    else:
        print("❌ TEST RESULT: FAILURE")
        print("❌ Austin C Crowder AI analysis timeout protection needs further work")
        print("❌ Production-blocking issue may still exist")
        sys.exit(1)

if __name__ == "__main__":
    main()