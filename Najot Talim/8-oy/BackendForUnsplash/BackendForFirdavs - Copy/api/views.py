from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Photo
from .serializer import PostSerializer

class PostViewSet(viewsets.ModelViewSet):
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticated]
    queryset = Photo.objects.all()  # <-- Bu qo‘shilishi kerak

    def get_queryset(self):
        return Photo.objects.filter(author=self.request.user)

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

