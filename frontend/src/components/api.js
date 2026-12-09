import axios from "axios"

const API=axios.create({
    baseURL:"https://mern-stack-n8of.vercel.app"
})

export default API;