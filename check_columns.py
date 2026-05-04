import pandas as pd

file_path = r"4_5863777149667777802.xlsx"   # لو اسم الملف مختلف غيّره هنا فقط

df = pd.read_excel(file_path)

print("========== COLUMNS ==========")
for i, col in enumerate(df.columns, 1):
    print(f"{i}. {col}")