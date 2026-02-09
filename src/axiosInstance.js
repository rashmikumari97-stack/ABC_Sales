import axios from "axios";

const api= axios.create({
    baseURL:"http://localhost:5000/api"
});

api.interceptors.request.use((config)=>{     //run before every API request used here to attach jwt token automatically
    const token = localStorage.getItem("token");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;

},
(error)=> Promise.reject(error)
);

api.interceptors.response.use(res=> res,err=>{  // runs after getting response or error from backend
    if(err.response?.status === 401){
        localStorage.removeItem("token");
        window.location.href='/login'

    }
    return Promise.reject(err)
}
)
export default api;