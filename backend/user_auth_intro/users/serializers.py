# users/serializers.py
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Profile

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ['phone', 'bio', 'profile_picture']


class UserSerializer(serializers.ModelSerializer):
    # OneToOne relationship থেকে field map করা
    phone = serializers.CharField(source='profile.phone', default="", read_only=True)
    bio = serializers.CharField(source='profile.bio', default="", read_only=True)
    profile_picture = serializers.ImageField(source='profile.profile_picture', default=None, read_only=True)

    class Meta:
        model = User
        fields = ['username', 'first_name', 'last_name', 'email', 'phone', 'bio', 'profile_picture']
