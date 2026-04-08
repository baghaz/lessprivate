from . import views
from django.urls import path,include
from django.contrib.auth import views as auth_views

urlpatterns = [
    path('', views.login_view, name="login_view"),
    path('home/', views.Index, name="home"),
    path('api/client/', views.ClientAPI, name="ClientAPI"),
    path('api/client/add/', views.AddClientAPI, name="AddClientAPI"),
    path('api/client/<int:id>/', views.ClientDetailsAPI, name="ClientDetailsAPI"),
    path('api/client/edit/<int:id>/', views.EditClientAPI, name="EditClientAPI"),
    path('api/client/delete/<int:id>/', views.DeleteClientAPI, name="DeleteClientAPI"),
    # Authentication URLs
    path('accounts/login/', auth_views.LoginView.as_view(template_name='login.html'), name='login'),
    path('logout/', views.custom_logout_view, name='logout'),
]
