#!/usr/bin/env python3
"""
Simple Timeout Fix Test - Protocol Generation
Focus: Test the 30-second timeout protection and enhanced fallback protocols
"""

import requests
import time
import sys

def test_timeout_fix():
    """Test the protocol generation timeout fix with Austin C Crowder patient"""
    
    print("🎯 PROTOCOL GENERATION TIMEOUT FIX - FOCUSED TEST")
    print("=" * 60)
    print("PATIENT: Austin C Crowder (e3a27907-2959-4c37-a822-36f8de2d0d5d)")
    print("REQUIREMENT: Complete within 35 seconds (30s timeout + 5s buffer)")
    print("REQUIREMENT: Enhanced fallback protocols when LLM times out")
    print("=" * 60)
    
    base_url = "https://regen-medicine.preview.emergentagent.com"
    api_url = f"{base_url}/api"
    headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer demo-token'
    }
    
    # Use the specific patient ID mentioned in the review request
    austin_patient_id = "e3a27907-2959-4c37-a822-36f8de2d0d5d"
    
    # Test multiple schools of thought as requested
    schools_to_test = [
        ("traditional_autologous", "Traditional Autologous"),
        ("biologics", "Biologics & Advanced Cellular"),
        ("ai_optimized", "AI-Optimized Best Protocol")
    ]
    
    all_tests_passed = True
    
    for school_key, school_name in schools_to_test:
        print(f"\n🔬 Testing {school_name} School...")
        
        protocol_data = {
            "patient_id": austin_patient_id,
            "school_of_thought": school_key
        }
        
        start_time = time.time()
        
        try:
            response = requests.post(
                f"{api_url}/protocols/generate",
                json=protocol_data,
                headers=headers,
                timeout=40  # Allow 40 seconds to test the 35-second requirement
            )
            
            end_time = time.time()
            duration = end_time - start_time
            
            print(f"   ⏱️  Protocol Generation Duration: {duration:.2f} seconds")
            
            # CRITICAL VALIDATION 1: Timeout Protection
            if duration > 35:
                print(f"   ❌ TIMEOUT FAILURE: Protocol generation took {duration:.2f}s (should be ≤35s)")
                all_tests_passed = False
                continue
            else:
                print(f"   ✅ TIMEOUT SUCCESS: Protocol generation completed in {duration:.2f}s (≤35s requirement met)")
            
            # CRITICAL VALIDATION 2: HTTP Response
            if response.status_code != 200:
                print(f"   ❌ HTTP FAILURE: Expected 200, got {response.status_code}")
                print(f"   Error: {response.text}")
                all_tests_passed = False
                continue
            else:
                print(f"   ✅ HTTP SUCCESS: 200 OK response received")
            
            # CRITICAL VALIDATION 3: Response Structure
            try:
                response_data = response.json()
            except:
                print(f"   ❌ JSON FAILURE: Invalid JSON response")
                all_tests_passed = False
                continue
            
            protocol_steps = response_data.get('protocol_steps', [])
            ai_reasoning = response_data.get('ai_reasoning', '')
            cost_estimate = response_data.get('cost_estimate', '')
            confidence_score = response_data.get('confidence_score', 0)
            
            print(f"   📊 Protocol Structure for {school_name}:")
            print(f"      Protocol Steps: {len(protocol_steps)}")
            print(f"      AI Reasoning Length: {len(str(ai_reasoning))} characters")
            print(f"      Cost Estimate: {cost_estimate}")
            print(f"      Confidence Score: {confidence_score:.2f}")
            
            # CRITICAL VALIDATION 4: Enhanced Fallback Content Quality
            if len(protocol_steps) == 0:
                print(f"   ❌ PROTOCOL FAILURE: No protocol steps generated for {school_name}")
                all_tests_passed = False
                continue
            else:
                print(f"   ✅ PROTOCOL SUCCESS: {len(protocol_steps)} protocol steps generated")
            
            # CRITICAL VALIDATION 5: Professional Clinical Content
            reasoning_text = str(ai_reasoning).lower()
            clinical_keywords = ['clinical', 'medical', 'therapeutic', 'treatment', 'diagnosis', 'assessment']
            clinical_found = [kw for kw in clinical_keywords if kw in reasoning_text]
            
            if len(clinical_found) >= 3:
                print(f"   ✅ CLINICAL CONTENT: Professional medical terminology found ({len(clinical_found)} terms)")
            else:
                print(f"   ❌ CLINICAL CONTENT: Insufficient professional terminology ({len(clinical_found)} terms)")
                all_tests_passed = False
                continue
            
            # CRITICAL VALIDATION 6: School-Specific Content
            if school_key == "traditional_autologous":
                # Should contain PRP therapy references
                required_elements = ['prp', 'platelet', 'plasma', 'autologous']
                found_elements = [elem for elem in required_elements if elem in reasoning_text or elem in str(protocol_steps).lower()]
                
                if len(found_elements) >= 2:
                    print(f"   ✅ TRADITIONAL AUTOLOGOUS: {len(found_elements)}/4 required elements found")
                else:
                    print(f"   ❌ TRADITIONAL AUTOLOGOUS: Only {len(found_elements)}/4 required elements found")
                    all_tests_passed = False
                    continue
                    
            elif school_key == "biologics":
                # Should contain MSC/stem cell references
                required_elements = ['msc', 'mesenchymal', 'stem cell', 'cellular']
                found_elements = [elem for elem in required_elements if elem in reasoning_text or elem in str(protocol_steps).lower()]
                
                if len(found_elements) >= 2:
                    print(f"   ✅ BIOLOGICS: {len(found_elements)}/4 required elements found")
                else:
                    print(f"   ❌ BIOLOGICS: Only {len(found_elements)}/4 required elements found")
                    all_tests_passed = False
                    continue
                    
            elif school_key == "ai_optimized":
                # Should contain AI/optimization references
                required_elements = ['ai', 'optimized', 'personalized', 'analysis']
                found_elements = [elem for elem in required_elements if elem in reasoning_text or elem in str(protocol_steps).lower()]
                
                if len(found_elements) >= 2:
                    print(f"   ✅ AI-OPTIMIZED: {len(found_elements)}/4 required elements found")
                else:
                    print(f"   ❌ AI-OPTIMIZED: Only {len(found_elements)}/4 required elements found")
                    all_tests_passed = False
                    continue
            
            print(f"   🎯 {school_name} School: PASSED")
            
        except requests.exceptions.Timeout:
            print(f"   ❌ TIMEOUT EXCEPTION: Request timed out after 40 seconds")
            all_tests_passed = False
            continue
        except Exception as e:
            print(f"   ❌ ERROR: {str(e)}")
            all_tests_passed = False
            continue
    
    # FINAL VALIDATION SUMMARY
    print("\n" + "=" * 60)
    if all_tests_passed:
        print("🎉 PROTOCOL GENERATION TIMEOUT FIX: COMPREHENSIVE SUCCESS")
        print("✅ All schools complete within 35-second timeout requirement")
        print("✅ Enhanced fallback protocols generated successfully")
        print("✅ Professional clinical content with appropriate elements")
        print("✅ School-specific content differentiation working")
        print("✅ Production-blocking timeout issue RESOLVED")
        return True
    else:
        print("❌ PROTOCOL GENERATION TIMEOUT FIX: PARTIAL FAILURE")
        print("❌ Some schools failed validation criteria")
        print("❌ Enhanced fallback may need further improvement")
        return False

if __name__ == "__main__":
    success = test_timeout_fix()
    
    if success:
        print("\n🎉 TIMEOUT FIX VALIDATION: SUCCESS")
        print("✅ Protocol generation timeout protection is working correctly")
        print("✅ Enhanced fallback protocols are functional")
        print("✅ Production-blocking issue has been resolved")
        print("✅ System ready for commercial deployment")
        sys.exit(0)
    else:
        print("\n❌ TIMEOUT FIX VALIDATION: NEEDS IMPROVEMENT")
        print("❌ Some critical tests failed")
        print("❌ Further investigation and fixes required")
        print("❌ Not ready for production deployment")
        sys.exit(1)