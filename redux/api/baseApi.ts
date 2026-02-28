import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

export const baseApi = createApi({
    reducerPath: "baseApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://rogidonate-server.vercel.app/api/v1/",
        prepareHeaders: (headers) => {
            const token = Cookies.get("token");
            if(token){
                headers.set("authorization", `Bearer ${token}`);
            }
            return headers
        },
    }),
    endpoints: () => ({}),
    tagTypes: ["User", "Doctor"]
})