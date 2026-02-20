import { BlogData } from "../BlogData";
import BlogCard from "./ui/BlogCard";

const BlogView = () => {
  return (
    <div className="max-w-7xl mx-auto m-5 ">
      <h1> BlogView</h1>
      {BlogData.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
};

export default BlogView;
