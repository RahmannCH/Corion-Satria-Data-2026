import pandas as pd
import os

folder_path = r"c:\Users\LENOVO\OneDrive\Documents\Satria Data\Website Satda 2026\dataset\Data BPJS\Data sampel 2015-2024\2025\Data Sampel Kontekstual Kesehatan Mental Edisi 2025\data"
file_path = os.path.join(folder_path, "KM2024_fktpkapitasi.dta")

if os.path.exists(file_path):
    print(f"Reading {file_path}...")
    try:
        df = pd.read_stata(file_path)
        print("Columns:")
        print(df.columns.tolist())
        print("\nHead:")
        print(df.head())
        print("\nData summary:")
        print(df.describe())
    except Exception as e:
        print(f"Error reading file: {e}")
else:
    print(f"File not found: {file_path}")
