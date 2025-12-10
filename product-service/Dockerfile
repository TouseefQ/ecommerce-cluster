# 1. Base Image
FROM python:3.9-slim

# 2. Work Directory
WORKDIR /app

# 3. Dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 4. Copy Code
COPY . .

# 5. Start Command
CMD ["python", "app.py"]