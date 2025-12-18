import dj_database_url
import os

# Security Note: Use environment variables for secrets
DATABASES = {
    'default': dj_database_url.config(
        default='sqlite:///db.sqlite3', # Falls back to SQLite for local dev
        conn_max_age=600
    )
}

# Add 'rest_framework' and 'corsheaders' to INSTALLED_APPS
INSTALLED_APPS = [
    # ... django apps
    'rest_framework',
    'corsheaders',
    'raya_app', 
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware', # Must be at the top
    # ... other middleware
]

CORS_ALLOW_ALL_ORIGINS = True # For development only