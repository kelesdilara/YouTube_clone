from django.db import models
from django.contrib.auth.models import User


class Video(models.Model):
    title        = models.CharField(max_length=255)
    description  = models.TextField(blank=True)
    video_file   = models.FileField(upload_to='videos/')
    thumbnail    = models.ImageField(upload_to='thumbnails/', blank=True, null=True)
    owner        = models.ForeignKey(User, on_delete=models.CASCADE, related_name='videos')
    created_at   = models.DateTimeField(auto_now_add=True)
    updated_at   = models.DateTimeField(auto_now=True)
    views        = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['-created_at']   

    def __str__(self):
        return self.title


class Comment(models.Model):
    video      = models.ForeignKey(Video, on_delete=models.CASCADE, related_name='comments')
    author     = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comments')
    text       = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']   

    def __str__(self):
        return f"{self.author.username} → {self.video.title}"