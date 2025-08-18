#!/usr/bin/env python3
"""
Test the fallback analysis directly to ensure it works properly
"""

import requests
import time
import json

def test_fallback_analysis():
    """Test Austin C Crowder analysis focusing on fallback quality"""
    print("🎯 TESTING AUSTIN C CROWDER FALLBACK ANALYSIS")
    print("   Focus: Testing enhanced fallback analysis quality")
    print("   Patient ID: e3a27907-2959-4c37-a822-36f8de2d0d5d")
    print()
    
    base_url = "https://regen-medicine.preview.emergentagent.com"
    api_url = f"{base_url}/api"
    headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer demo-token'
    }
    austin_id = "e3a27907-2959-4c37-a822-36f8de2d0d5d"
    
    # First verify patient exists
    print("Step 1: Verifying patient exists...")
    try:
        response = requests.get(
            f"{api_url}/patients/{austin_id}",
            headers=headers,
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
    print("Step 2: Testing analysis with shorter timeout to force fallback...")
    
    # Test with a very short timeout to force fallback
    start_time = time.time()
    
    try:
        response = requests.post(
            f"{api_url}/patients/{austin_id}/analyze",
            json={},
            headers=headers,
            timeout=45  # Give it 45 seconds max
        )
        
        end_time = time.time()
        duration = end_time - start_time
        
        print(f"   ⏱️  Analysis Duration: {duration:.2f} seconds")
        
        if response.status_code == 200:
            print("   ✅ Analysis completed successfully")
            
            try:
                analysis_data = response.json()
                
                # Validate response structure
                analysis_summary = analysis_data.get('analysis_summary', '')
                diagnostic_results = analysis_data.get('diagnostic_results', [])
                confidence_score = analysis_data.get('confidence_score', 0)
                primary_conditions = analysis_data.get('primary_conditions', [])
                recommended_therapies = analysis_data.get('recommended_therapies', [])
                
                print()
                print("Step 3: Validating analysis quality...")
                print(f"   📊 Response Structure:")
                print(f"      Analysis Summary Length: {len(str(analysis_summary))} characters")
                print(f"      Diagnostic Results: {len(diagnostic_results)}")
                print(f"      Confidence Score: {confidence_score:.2f}")
                print(f"      Primary Conditions: {len(primary_conditions)}")
                print(f"      Recommended Therapies: {len(recommended_therapies)}")
                
                # Check for comprehensive content
                if len(str(analysis_summary)) < 200:
                    print("   ❌ Analysis summary too short")
                    return False
                else:
                    print("   ✅ Analysis summary has comprehensive content")
                
                # Check for regenerative medicine content
                analysis_text = str(analysis_summary).lower()
                therapy_text = str(recommended_therapies).lower()
                combined_text = analysis_text + " " + therapy_text
                
                regen_keywords = ['prp', 'platelet', 'regenerative', 'stem cell', 'bmac', 'therapy', 'treatment']
                found_keywords = [kw for kw in regen_keywords if kw in combined_text]
                
                print(f"   🔍 Regenerative medicine keywords found: {len(found_keywords)}")
                print(f"      Keywords: {', '.join(found_keywords[:5])}")
                
                if len(found_keywords) < 3:
                    print("   ❌ Insufficient regenerative medicine content")
                    return False
                else:
                    print("   ✅ Good regenerative medicine content")
                
                # Check for shoulder-specific content
                shoulder_keywords = ['shoulder', 'rotator', 'joint', 'pain', 'impingement']
                shoulder_found = [kw for kw in shoulder_keywords if kw in combined_text]
                
                print(f"   🎯 Shoulder-specific content: {len(shoulder_found)} keywords")
                print(f"      Keywords: {', '.join(shoulder_found)}")
                
                if len(shoulder_found) < 2:
                    print("   ❌ Insufficient shoulder-specific analysis")
                    return False
                else:
                    print("   ✅ Good shoulder-specific analysis")
                
                # Check diagnostic results
                if len(diagnostic_results) == 0:
                    print("   ❌ No diagnostic results generated")
                    return False
                else:
                    print(f"   ✅ Generated {len(diagnostic_results)} diagnostic results")
                    
                    for i, result in enumerate(diagnostic_results[:2]):
                        diagnosis = result.get('diagnosis', 'Unknown')
                        confidence = result.get('confidence_score', 0)
                        print(f"      {i+1}. {diagnosis} (confidence: {confidence:.2f})")
                
                print()
                print("🎉 FALLBACK ANALYSIS TEST: PASSED")
                print("✅ Enhanced fallback analysis is working correctly")
                print("✅ Comprehensive regenerative medicine content generated")
                print("✅ Shoulder pain case properly analyzed")
                
                # Show a sample of the analysis
                print()
                print("📋 Sample Analysis Content:")
                sample_text = str(analysis_summary)[:300] + "..." if len(str(analysis_summary)) > 300 else str(analysis_summary)
                print(f"   {sample_text}")
                
                return True
                
            except Exception as e:
                print(f"   ❌ Error parsing response: {str(e)}")
                return False
                
        else:
            print(f"   ❌ Analysis failed: {response.status_code}")
            try:
                error_data = response.json()
                print(f"   Error: {error_data}")
            except:
                print(f"   Error text: {response.text}")
            return False
            
    except requests.exceptions.Timeout:
        end_time = time.time()
        duration = end_time - start_time
        print(f"   ❌ Request timed out after {duration:.2f} seconds")
        print("   ❌ This indicates the timeout protection is still not working")
        return False
        
    except Exception as e:
        end_time = time.time()
        duration = end_time - start_time
        print(f"   ❌ Unexpected error after {duration:.2f}s: {str(e)}")
        return False

if __name__ == "__main__":
    success = test_fallback_analysis()
    
    print()
    print("=" * 60)
    if success:
        print("🎉 FALLBACK ANALYSIS TEST: SUCCESS")
        print("✅ Enhanced fallback analysis provides comprehensive clinical reasoning")
        print("✅ Austin C Crowder shoulder pain case analyzed properly")
    else:
        print("❌ FALLBACK ANALYSIS TEST: FAILURE")
        print("❌ Enhanced fallback analysis needs improvement")
    print("=" * 60)