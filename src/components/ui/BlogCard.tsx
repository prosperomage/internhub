import { Link } from "@tanstack/react-router";
import type { BlogPost } from "../../types";

interface props {
  blog: BlogPost;
}

const BlogCard = ({ blog }: props) => {
  return (
    <div className="border p-4 rounded-lg shadow-md gap-2 space-3 ">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-40 object-cover rounded-md"
      />
      <h2 className="text-xl font-bold mt-3">{blog.title}</h2>
      <p className="text-gray-500 text-sm">
        {blog.date} • {blog.readTime}
      </p>
      <p className="mt-2 text-gray-700">{blog.excerpt}</p>

      <Link
        to={`/blog/${blog.slug}`}
        className="text-blue-600 font-semibold mt-3 inline-block"
      >
        Read More →
      </Link>
    </div>
  );
};

export default BlogCard;
