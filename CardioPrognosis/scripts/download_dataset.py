
import pandas as pd
from ucimlrepo import fetch_ucirepo
from pathlib import Path

# 1. Fetch the UCI Heart Disease dataset
print("Downloading Heart Disease dataset...")

heart_disease = fetch_ucirepo(id=45)

# 2. Extract features and target
X = heart_disease.data.features
y = heart_disease.data.targets

# 3. Combine features and target
df = pd.concat([X, y], axis=1)

# 4. Preserve missing values consistently
df = df.replace("?", pd.NA)

# 5. Create output directory
output_dir = Path("data/raw")
output_dir.mkdir(parents=True, exist_ok=True)

# 6. Save original dataset
output_path = output_dir / "heart_disease_raw.csv"
df.to_csv(output_path, index=False)

# 7. Display dataset information
print("\nDataset downloaded successfully!")

print("\nShape:", df.shape)

print("\nColumns:")
print(df.columns.tolist())

print("\nFirst five records:")
print(df.head())

print("\nMissing values:")
print(df.isnull().sum())

print("\nTarget distribution:")
print(df["num"].value_counts(dropna=False).sort_index())

print("\nSaved at:", output_path)
