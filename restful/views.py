from django.shortcuts import render
from .models import Clients
from .serializers import ClientSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.http import HttpResponse
from rest_framework.pagination import PageNumberPagination

from django.contrib.auth import authenticate, login,logout
from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_POST
from django.views.decorators.cache import never_cache

@require_POST
def custom_logout_view(request):
    logout(request)
    request.session.flush()
    return redirect('login')

def login_view(request):
    if request.method == 'POST':
        username = request.POST['username']
        password = request.POST['password']
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('api/client/')  # Redirect to the Penguin API or another page
        else:
            return render(request, 'login.html', {'error': 'Invalid username or password'})

    return render(request, 'login.html')

@login_required
def Index(request):
    return render(request, 'Index.html')

class ClientPagination(PageNumberPagination):
    page_size = 20 # Number of items per page
    page_size_query_param = 'page_size'
    max_page_size = 1100

@login_required
@api_view(['GET'])
@never_cache
def ClientAPI(request):
    Clien = Clients.objects.all().order_by('id')
    paginator = ClientPagination()
    paginated_Clients = paginator.paginate_queryset(Clien, request)
    serializer = ClientSerializer(paginated_Clients, many=True)
    return paginator.get_paginated_response(serializer.data)

@api_view(['GET'])
def ClientDetailsAPI(request, id):
    vclient = get_object_or_404(Clients, id=id)
    serializer = ClientSerializer(vclient, many=False)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['POST'])
def AddClientAPI(request):
    serializer = ClientSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT'])
def EditClientAPI(request, id):
    vclient = get_object_or_404(Clients, id=id)
    serializer = ClientSerializer(vclient, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    print(request.data)
    return Response(serializer.errors, status=status.HTTP_304_NOT_MODIFIED)

@api_view(['DELETE'])
def DeleteClientAPI(request, id):
    if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
        vclient = get_object_or_404(Clients, id=id)
        vclient.delete()
        return Response('Client successfully Deleted!', status=status.HTTP_200_OK)

    return Response("That Client Doesn't Exists!", status=status.HTTP_204_NO_CONTENT)