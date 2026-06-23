const BASE_URL = "http://127.0.0.1:8000/api/"

// regoster api
export const registerUser = async (formdata) => {
    const response = await fetch(`${BASE_URL}auth/register/`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify(formdata)
    })
    const data = await response.json()
    return data;
}


// login api
export const loginUser = async (formdata) => {
    const response = await fetch(`${BASE_URL}auth/login/`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify(formdata)
    });
    const data = await response.json()
    return data;
}

// dashboard api
export const getdashboard = async () => {
    const accessToken = localStorage.getItem('access')
    const response = await fetch(`${BASE_URL}auth/dashboard/`,{
        method:'GET',
        headers:{
            'Authorization' : `Bearer ${accessToken}`,
        },
    })
    const data = await response.json()
    return data;
}


// get students api allow any
export const getstudents = async () => {
    const response = await fetch(`${BASE_URL}students/`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
        }
    })
    const data = await response.json()
    return data;
}


// add students api
export const addStudent = async (formdata) => {
    const accessToken = localStorage.getItem('access')
    const response = await fetch(`${BASE_URL}students/add/`,{
        method:'POST',
        headers:{
            'Authorization':`Bearer ${accessToken}`,
            'Content-Type' : 'application/json',
        },
        body:JSON.stringify(formdata)
    })
    const data = await response.json()
    return data;
}

// delete student api
export const deleteStudent = async (id) => {
  const accessToken = localStorage.getItem('access')

  const response = await fetch(`${BASE_URL}students/edit/${id}/`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  })

  const data = await response.json()
  return data
}


// update student api
export const updateStudent = async (id, formdata) => {
  const accessToken = localStorage.getItem('access')

  const response = await fetch(`${BASE_URL}students/edit/${id}/`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify(formdata)
  })

  const data = await response.json()
  return data
}