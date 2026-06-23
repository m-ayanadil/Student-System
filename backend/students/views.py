from rest_framework.decorators import api_view , permission_classes
from rest_framework.permissions import AllowAny , IsAuthenticated
from rest_framework.response import Response
from .models import Student
from .serializer import StudentSerializer


# Student Add API
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def student_add(request):
    serializer = StudentSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({
            "message":"Student Added",
            "students":serializer.data,
        })
    return Response(serializer.errors)

# Student Public List API
@api_view(['GET'])
@permission_classes([AllowAny])
def student_list(request):
    students = Student.objects.all().order_by('-id')
    serializer = StudentSerializer(students , many=True)
    return Response({'students':serializer.data})


# Update Student API
@api_view([ 'DELETE' , 'PUT' ])
@permission_classes([IsAuthenticated])
def student_update_delete(request , id):
    try:
        student = Student.objects.get(id=id)
    except Student.DoesNotExist:
        return Response({'meesage','Student Not Found.'})
    
    if request.method == 'PUT':
        serializer = StudentSerializer(student , data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message':'student updated successfully.',
                'student': serializer.data
            })
        return Response(serializer.errors)
    elif request.method == 'DELETE':
        student.delete()
        return Response({'message':'student deleted successfully.'})