from django.urls import path , include
from files.admin_site import public_admin_site

urlpatterns = [
    path("admin/", public_admin_site.urls),
    path("api/files/", include("files.urls")),
]