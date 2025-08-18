#!/usr/bin/env python3
"""
Debug script to test the timeout implementation directly
"""

import asyncio
import time
import sys
import os
sys.path.append('/app/backend')

from server import RegenerativeMedicineAI, PatientData

async def test_timeout():
    print("Testing timeout implementation directly...")
    
    # Create a test patient data
    patient_data = PatientData(
        patient_id="e3a27907-2959-4c37-a822-36f8de2d0d5d",
        practitioner_id="test-practitioner",
        demographics={"name": "Austin C Crowder", "age": "50", "gender": "Male"},
        chief_complaint="Right shoulder pain with decreased range of motion, 8 months duration, seeking alternatives to shoulder surgery",
        history_present_illness="50-year-old construction manager with progressive right shoulder pain over 8 months. Pain worse with overhead activities, night pain disrupting sleep. Failed conservative management including physical therapy, NSAIDs, and one cortisone injection. Seeking regenerative medicine alternatives to avoid shoulder surgery."
    )
    
    # Initialize AI engine
    ai_engine = RegenerativeMedicineAI("demo-key")
    
    print("Starting analysis with timeout protection...")
    start_time = time.time()
    
    try:
        result = await ai_engine.analyze_patient_data(patient_data)
        end_time = time.time()
        duration = end_time - start_time
        
        print(f"✅ Analysis completed in {duration:.2f} seconds")
        print(f"Analysis summary length: {len(str(result.get('analysis_summary', '')))}")
        print(f"Confidence score: {result.get('confidence_score', 0)}")
        
        return True
        
    except asyncio.TimeoutError:
        end_time = time.time()
        duration = end_time - start_time
        print(f"❌ Analysis timed out after {duration:.2f} seconds")
        return False
        
    except Exception as e:
        end_time = time.time()
        duration = end_time - start_time
        print(f"❌ Analysis failed after {duration:.2f} seconds: {str(e)}")
        return False

if __name__ == "__main__":
    asyncio.run(test_timeout())