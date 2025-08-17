from django.contrib import admin
from django.urls import path
from qr.views import generate_qr

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/generate/', generate_qr, name='generate_qr'),
]
