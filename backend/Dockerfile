FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --index-url https://download.pytorch.org/whl/cpu "torch>=2.4,<3" \
    && pip install --no-cache-dir -r requirements.txt \
    && useradd --create-home docmind \
    && mkdir -p storage/documents storage/chroma \
    && chown -R docmind:docmind storage
COPY app app
COPY alembic alembic
COPY alembic.ini .
USER docmind
EXPOSE 8000
CMD ["python", "-m", "app"]
