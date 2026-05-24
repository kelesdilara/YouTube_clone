from django.urls import path
from .views import (
    VideoListView,
    VideoCreateView,
    VideoDetailView,
    VideoUpdateView,
    VideoDeleteView,
    MyVideosView,
    CommentCreateView,
    CommentDeleteView,
)

urlpatterns = [
    # Video işlemleri
    path('',                        VideoListView.as_view(),    name='video-list'),
    path('create/',                 VideoCreateView.as_view(),  name='video-create'),
    path('<int:pk>/',               VideoDetailView.as_view(),  name='video-detail'),
    path('<int:pk>/update/',        VideoUpdateView.as_view(),  name='video-update'),
    path('<int:pk>/delete/',        VideoDeleteView.as_view(),  name='video-delete'),
    path('my/',                     MyVideosView.as_view(),     name='my-videos'),

    # Yorum işlemleri
    path('<int:pk>/comment/',           CommentCreateView.as_view(), name='comment-create'),
    path('comments/<int:pk>/delete/',   CommentDeleteView.as_view(), name='comment-delete'),
]