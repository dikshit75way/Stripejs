import axios from "axios";
import type { Blog } from "../types/blog";

const API_URL = "http://localhost:1337/api/blogs?populate=*";
const Api="http://localhost:1337/api/blogs";

export const getBlogs = async (): Promise<Blog[]> => {
  const res = await axios.get(API_URL);
  console.log("debugging the data from strapi...", res);


  return res.data.data as Blog[];
};
export const createBlog = async (payload: any) => {
  console.log("payload" , payload)
  return axios.post("http://localhost:1337/api/blogs", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const getBlogBySlug = async (slug: string): Promise<Blog | null> => {
  const res = await axios.get(`${Api}?filters[slug][$eq]=${slug}&populate=*`);
  const data = res.data.data;
   console.log("get by slug data " , data[0]);
  if (data && data.length > 0) return data[0] as Blog;
 
  return null;
}