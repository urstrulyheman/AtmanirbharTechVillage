FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app app
EXPOSE 8000
ENV CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
ENV OPENAI_MODEL=gpt-5-mini
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
