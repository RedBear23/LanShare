import mimetypes
from pathlib import Path
from django.db import models
import mimetypes

VIDEO_MIME_TYPES = {
    ".mp4": "video/mp4",
    ".m4v": "video/mp4",
    ".mkv": "video/x-matroska",
    ".webm": "video/webm",
    ".avi": "video/x-msvideo",
    ".mov": "video/quicktime",
    ".wmv": "video/x-ms-wmv",
    ".flv": "video/x-flv",
    ".3gp": "video/3gpp",
    ".mpeg": "video/mpeg",
    ".mpg": "video/mpeg",
    ".ts": "video/mp2t",
}


def get_mime_type(filename):
    extension = Path(filename).suffix.lower()

    if extension in VIDEO_MIME_TYPES:
        return VIDEO_MIME_TYPES[extension]

    return mimetypes.guess_type(filename)[0] or "application/octet-stream"



class SharedFile(models.Model):
    file = models.FileField(upload_to="files/")
    original_name = models.CharField(max_length=255)
    size = models.PositiveBigIntegerField()
    mime_type = models.CharField(max_length=100, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if self.file:
            self.size = self.file.size

            if not self.original_name:
                self.original_name = self.file.name.split("/")[-1]

            self.mime_type = get_mime_type(self.original_name)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.original_name
