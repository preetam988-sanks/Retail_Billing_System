import axios from "axios";

export const login = async (data) => {
    console.log(data);
    return await axios.post("http://localhost:9090/api/v1.0/logins", data);
};
