from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Video, Comment


class CommentAuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model  = User
        fields = ['id', 'username']


class CommentSerializer(serializers.ModelSerializer):
    author = CommentAuthorSerializer(read_only=True)  # Yorum yapanın bilgisi

    class Meta:
        model  = Comment
        fields = ['id', 'author', 'text', 'created_at']


class VideoOwnerSerializer(serializers.ModelSerializer):
    class Meta:
        model  = User
        fields = ['id', 'username']


class VideoListSerializer(serializers.ModelSerializer):
    """
    Video listesi için kullanılır (tüm detaylar gelmez, hafif tutar)
    """
    owner          = VideoOwnerSerializer(read_only=True)
    comment_count  = serializers.SerializerMethodField()

    class Meta:
        model  = Video
        fields = [
            'id', 'title', 'description', 'thumbnail',
            'owner', 'created_at', 'views', 'comment_count'
        ]

    def get_comment_count(self, obj):
        return obj.comments.count()


class VideoDetailSerializer(serializers.ModelSerializer):
    """
    Tek video sayfası için kullanılır (yorumlar da gelir)
    """
    owner    = VideoOwnerSerializer(read_only=True)
    comments = CommentSerializer(many=True, read_only=True)

    class Meta:
        model  = Video
        fields = [
            'id', 'title', 'description', 'video_file', 'thumbnail',
            'owner', 'created_at', 'updated_at', 'views', 'comments'
        ]


class VideoCreateSerializer(serializers.ModelSerializer):
    """
    Video yüklemek için kullanılır
    """
    class Meta:
        model  = Video
        fields = ['id', 'title', 'description', 'video_file', 'thumbnail']

    def create(self, validated_data):
        # Owner otomatik olarak giriş yapan kullanıcı olur
        validated_data['owner'] = self.context['request'].user
        return super().create(validated_data)