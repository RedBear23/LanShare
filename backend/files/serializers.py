
from rest_framework import serializers
from .models import SharedFile


class SharedFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = SharedFile
        fields = ["id", "original_name", "size", "uploaded_at"]
        read_only_fields = fields
