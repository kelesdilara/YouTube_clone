from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import RegisterView, MeView, UserProfileView

urlpatterns = [
    # Kayıt ve giriş
    path('register/',       RegisterView.as_view(),         name='register'),
    path('login/',          TokenObtainPairView.as_view(),  name='login'),
    path('token/refresh/',  TokenRefreshView.as_view(),     name='token-refresh'),

    # Kullanıcı bilgileri
    path('me/',             MeView.as_view(),               name='me'),
    path('user/<int:pk>/',  UserProfileView.as_view(),      name='user-profile'),
]