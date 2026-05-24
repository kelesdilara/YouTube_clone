from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import Video, Comment
from .serializers import (
    VideoListSerializer,
    VideoDetailSerializer,
    VideoCreateSerializer,
    CommentSerializer
)


class IsOwnerOrReadOnly(permissions.BasePermission):
    """
    Sadece videonun sahibi düzenleyebilir/silebilir.
    Diğerleri sadece okuyabilir.
    """
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.owner == request.user


class VideoListView(generics.ListAPIView):
    """
    Tüm videoları listeler — GET /api/videos/
    """
    queryset           = Video.objects.all()
    serializer_class   = VideoListSerializer
    permission_classes = [permissions.AllowAny]


class VideoCreateView(generics.CreateAPIView):
    """
    Yeni video yükler — POST /api/videos/create/
    """
    serializer_class   = VideoCreateSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class VideoDetailView(generics.RetrieveAPIView):
    """
    Tek video getirir, görüntülenme sayısını artırır — GET /api/videos/<id>/
    """
    queryset           = Video.objects.all()
    serializer_class   = VideoDetailSerializer
    permission_classes = [permissions.AllowAny]

    def retrieve(self, request, *args, **kwargs):
        video = self.get_object()
        video.views += 1
        video.save()
        serializer = self.get_serializer(video)
        return Response(serializer.data)


class VideoUpdateView(generics.UpdateAPIView):
    """
    Video günceller — PUT/PATCH /api/videos/<id>/update/
    Sadece video sahibi yapabilir.
    """
    queryset           = Video.objects.all()
    serializer_class   = VideoCreateSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]


class VideoDeleteView(generics.DestroyAPIView):
    """
    Video siler — DELETE /api/videos/<id>/delete/
    Sadece video sahibi yapabilir.
    """
    queryset           = Video.objects.all()
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]


class MyVideosView(generics.ListAPIView):
    """
    Giriş yapan kullanıcının kendi videolarını getirir — GET /api/videos/my/
    """
    serializer_class   = VideoListSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Video.objects.filter(owner=self.request.user)


class CommentCreateView(generics.CreateAPIView):
    """
    Videoya yorum ekler — POST /api/videos/<id>/comment/
    """
    serializer_class   = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        video = get_object_or_404(Video, pk=self.kwargs['pk'])
        serializer.save(author=self.request.user, video=video)


class CommentDeleteView(generics.DestroyAPIView):
    """
    Yorum siler — DELETE /api/comments/<id>/delete/
    Sadece yorumu yazan silebilir.
    """
    queryset           = Comment.objects.all()
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        comment = get_object_or_404(Comment, pk=self.kwargs['pk'])
        if comment.author != self.request.user:
            self.permission_denied(self.request)
        return comment
