from django.urls import path
from . import views, api_views
from django.urls import include

from . import api_views
from .views import register_user

urlpatterns = [
    path('', views.home, name='home'),
    path("accounts/", include("django.contrib.auth.urls")),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('sign_up/', views.sign_up, name='sign_up'),
    path("profile/update/", views.profile_update, name="profile_update"),
    path("profile/delete/", views.delete_user, name="delete_user"),
    path('login/', api_views.api_login, name='api_login'),
    path('profile/', api_views.get_profile, name='api_profile'),
    path('api/get-csrf/', api_views.get_csrf, name='get_csrf'),
    path("logout/", api_views.api_logout, name="api_logout"),
    path('register/', register_user),

 


]

