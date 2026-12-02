
from django.http import FileResponse, Http404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser

from .models import SharedFile
from .serializers import SharedFileSerializer


class FileListView(APIView):
    def get(self, request):
        files = SharedFile.objects.order_by("-uploaded_at")
        serializer = SharedFileSerializer(files, many=True)
        return Response(serializer.data)


class FileUploadView(APIView):
    parser_classes = [MultiPartParser]

    def post(self, request):
        uploaded_file = request.FILES.get("file")

        if not uploaded_file:
            return Response(
                {"error": "No file provided"},
                status=status.HTTP_400_BAD_REQUEST
            )

        shared_file = SharedFile.objects.create(
            file=uploaded_file,
            original_name=uploaded_file.name,
        )

        serializer = SharedFileSerializer(shared_file)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class FileDownloadView(APIView):
    def get(self, request, pk):
        try:
            shared_file = SharedFile.objects.get(pk=pk)
        except SharedFile.DoesNotExist:
            raise Http404

        return FileResponse(
        shared_file.file.open("rb"),
        as_attachment=True,
        filename=shared_file.original_name,
        content_type=shared_file.mime_type,
    )
