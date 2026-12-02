
from django.contrib.admin import AdminSite


class PublicAdminSite(AdminSite):
    def has_permission(self, request):
        return True


public_admin_site = PublicAdminSite(name="public_admin")
