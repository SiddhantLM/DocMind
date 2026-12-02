from alembic import context
from app import models
from app.core.config import get_settings
from app.db.session import build_engine

url = get_settings().database_url.get_secret_value()
metadata = models.Base.metadata

if context.is_offline_mode():
    context.configure(url=url, target_metadata=metadata, literal_binds=True)
    with context.begin_transaction():
        context.run_migrations()
else:
    engine = build_engine(url)
    try:
        with engine.connect() as connection:
            context.configure(connection=connection, target_metadata=metadata)
            with context.begin_transaction():
                context.run_migrations()
    finally:
        engine.dispose()
