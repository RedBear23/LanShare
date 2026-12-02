
from django.contrib import admin

from .models import SharedFile
from .admin_site import public_admin_site


class SharedFileAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "original_name",
        "mime_type",
        "size",
        "uploaded_at",
    )

    list_display_links = (
        "id",
        "original_name",
    )

    search_fields = (
        "original_name",
        "mime_type",
    )

    list_filter = (
        "mime_type",
        "uploaded_at",
    )

    readonly_fields = (
        "size",
        "mime_type",
        "uploaded_at",
    )

    ordering = ("-uploaded_at",)

        # Automatically set original filename
    
    def save_model(self, request, obj, form, change):
        uploaded_file = form.cleaned_data.get("file")

        if uploaded_file and not change:
            original_name = getattr(
                uploaded_file,
                "original_name",
                None,
            ) or uploaded_file.name

            obj.original_name = original_name

        super().save_model(request, obj, form, change)

    # Hide original_name field from admin form
    def get_exclude(self, request, obj=None):
        exclude = list(super().get_exclude(request, obj) or [])

        if "original_name" not in exclude:
            exclude.append("original_name")

        return exclude

    # Public permissions
    def has_view_permission(self, request, obj=None):
        return True

    def has_add_permission(self, request):
        return True

    def has_change_permission(self, request, obj=None):
        return True

    def has_delete_permission(self, request, obj=None):
        return True

    # Disable admin logging
    def log_addition(self, request, obj, message):
        pass

    def log_change(self, request, obj, message):
        pass

    def log_deletion(self, request, obj, object_repr):
        pass

    def log_deletions(self, request, queryset):
        pass


public_admin_site.register(SharedFile, SharedFileAdmin)
