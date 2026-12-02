from django.urls import path

from .views import (
    FileListView,
    FileUploadView,
    FileDownloadView,
)

urlpatterns = [
    path("", FileListView.as_view()),
    path("upload/", FileUploadView.as_view()),
    path("<int:pk>/download/", FileDownloadView.as_view()),
]
