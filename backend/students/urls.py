from django.urls import path
from . import views

urlpatterns = [
    path('students/' , views.student_list , name='student_list' ),
    path('students/add/' , views.student_add , name='student_add' ),
    path('students/edit/<int:id>/' , views.student_update_delete , name='student_update_delete' ),
]