import sys
import json
import os
import glob
import pandas as pd
from pandasai import SmartDataframe
from pandasai.llm import GoogleGemini

def main():
    try:
        csv_path = os.environ.get("CSV_PATH")
        query = os.environ.get("QUERY")
        api_key = os.environ.get("GEMINI_API_KEY")
        charts_dir = os.environ.get("CHARTS_DIR")

        if not csv_path or not query or not api_key or not charts_dir:
            print(json.dumps({"type": "error", "error": "Missing environment variables for python script."}))
            return

        os.makedirs(charts_dir, exist_ok=True)
        
        # Get list of existing charts before to find what's new
        existing_charts = set(glob.glob(os.path.join(charts_dir, '*.png')))

        df = pd.read_csv(csv_path)
        llm = GoogleGemini(api_key=api_key)
        
        sdf = SmartDataframe(df, config={
            "llm": llm,
            "save_charts": True,
            "save_charts_path": charts_dir,
            "open_charts": False,
            "verbose": False
        })
        
        response = sdf.chat(query)
        
        # Check for new charts
        current_charts = set(glob.glob(os.path.join(charts_dir, '*.png')))
        new_charts = current_charts - existing_charts
        
        if new_charts:
            # If a new chart was generated, return that chart
            latest_chart = sorted(list(new_charts), key=os.path.getmtime)[-1]
            filename = os.path.basename(latest_chart)
            print(json.dumps({
                "type": "chart",
                "value": filename
            }))
            return

        # Otherwise, process the standard response
        if isinstance(response, str) and response.endswith('.png') and os.path.exists(response):
             filename = os.path.basename(response)
             print(json.dumps({
                 "type": "chart",
                 "value": filename
             }))
        elif 'SmartDataframe' in str(type(response)):
             print(json.dumps({
                 "type": "dataframe",
                 "value": response.to_dict(orient="records")
             }))
        else:
             print(json.dumps({
                 "type": "text",
                 "value": str(response)
             }))

    except Exception as e:
        print(json.dumps({
            "type": "error",
            "error": str(e)
        }))

if __name__ == "__main__":
    main()
