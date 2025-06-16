import Axios from 'axios';

let baseURL = process.env.BASE_URL;
let env = "dev";
if (env === "prod") {
    baseURL = "http://my-cv.teamwill-digital.com/api";
} else if (env === "dev") {
    baseURL = "http://localhost:3000/api";
}
const axios = Axios.create({
    baseURL: baseURL,
    withCredentials: true
});

export default axios;
