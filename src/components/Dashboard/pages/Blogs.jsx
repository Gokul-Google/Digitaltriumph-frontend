import React, { useState, useEffect, useRef, use } from "react";
import {Link, useParams} from 'react-router-dom';
import axios from 'axios';
import DOMPurify from "dompurify";
import RichTextEditor from "../shared/RichTextEditor";
import {Pencil, Trash2 } from 'lucide-react'

const Blogs = () => {
 const [showPreview, setShowPreview] = useState(false);
  const [featured, setFeatured] = useState(null);
  
    const [rest, setRest] = useState([]);
  const fileInputRef = useRef(null);
  const [postList, setPostList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [posts, setPosts] = useState({
    image: null,
    title: "",
    categories: "",
   // author: "",
    content: "",
  });
const [searchTerm, setSearchTerm] = useState("");
    const [filteredPosts, setFilteredPosts] = useState(postList);
  
 
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setPosts({ ...posts, image: files[0] });
    } else {
      setPosts({ ...posts, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
if (!posts.content || posts.content === "<p><br></p>") {
  alert("Blog content is required");
  return;
}

    const formData = new FormData();
    const safeContent = DOMPurify.sanitize(posts.content);
    formData.append("title", posts.title);
    //formData.append("author", posts.author);
    formData.append("categories", posts.categories);
    formData.append("content", safeContent);
    if (posts.image) formData.append("image", posts.image);

    try{
if(editId){
  //update
  const res = await axios.put(
     `${import.meta.env.VITE_BASE_URL}/api/blog/blogs/${editId}`,
     formData
  );
  setPostList((prev)=>
  prev.map((p)=>(p._id === editId ? res.data : p)));
  setEditId(null);
}else{
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/blog/blogs`,
        formData
      );
    

  setPostList((prev) => [res.data, ...prev]);
    }
    setPosts({ 
      title: "",
       // author: "", 
       categories: "", 
       content: "", 
       image: null });
    if(fileInputRef.current){
      fileInputRef.current.value=null;
    }
    }catch(error)
    {
console.error("Blog upload failed", error);
    }
  };



useEffect(() => {
  const fetchBlogs = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/blog/blogs`);
      setPostList(res.data); // all blogs in one list
    } catch (error) {
      console.error("Failed to fetch blogs", error);
    }
  };
  fetchBlogs();
}, []);

   useEffect(() => {
      const lowerSearch = searchTerm.toLowerCase();
      setFilteredPosts(
        postList.filter(
          (post) =>
            post.title.toLowerCase().includes(lowerSearch) ||
             (post.categories &&
          post.categories.toLowerCase().includes(lowerSearch)
          ) ||
        (post.content && post.content.toLowerCase().includes(lowerSearch))
    )
  );
}, [searchTerm, postList]);

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3  gap-6">

        {/* LEFT – BLOG FORM */}
        <div className="lg:col-span-2  rounded-xl shadow-lg p-6">
          <h1 className="text-2xl font-bold mb-4">
            📰 My Blog
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-lg font-semibold ">
              Create Blog Post
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
<div className="flex flex-col w-full gap-4">
            <input
              type="text"
              name="title"
              placeholder="Enter title"
              value={posts.title}
              // ref={fileInputRef}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border
              shadow-md focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="text"
              name="author"
              //  ref={fileInputRef}
               placeholder="Author name"
              // value={posts.author}
              // onChange={handleChange}
              disabled
              
              className="w-full px-4 py-2 rounded-lg border
              shadow-md focus:ring-2 focus:ring-blue-500 outline-none"
            />
            </div>
            <div className="flex flex-col w-full gap-4">
<select value={posts.categories} onChange={handleChange} name="categories"
className="w-full px-4 py-2 rounded-lg border
              shadow-md focus:ring-2 focus:ring-blue-500 outline-none">
  <option className="bg-slate-900 text-white" value="">Select Categories</option>
  <option className="bg-slate-900 text-white" value="Automation">Automation</option>
  <option className="bg-slate-900 text-white" value="Cybersecurity">Cybersecurity</option>
  <option className="bg-slate-900 text-white" value="Data-Analytics">Data Analytics</option>
  <option className="bg-slate-900 text-white" value="Development">Development</option>
  <option className="bg-slate-900 text-white" value="Innovation">Innovation</option>
  <option className="bg-slate-900 text-white" value="Technology">Technology</option>
</select>
   <input
              type="file"
              accept="image/*"
              name="image"
               ref={fileInputRef}
              onChange={handleChange}
              required={!editId}
              className="w-full text-sm file:px-4 file:py-2 file:rounded-lg file:border-0 text-lime-400
                         file:bg-blue-500 file:text-white hover:file:bg-blue-700"
            />

</div>
<div className="col-span-1 sm:col-span-2">
            {/* <textarea
              name="content"
              placeholder="Write your blog content..."
              rows="5"
              value={posts.content}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 
              dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            /> */}
            <RichTextEditor
            name='content'
            key={editId || "new"}
  value={posts.content}
  onChange={(content) =>
    setPosts({ ...posts, content })
  }
/>
</div>
         <div className="flex gap-3">
  <button
    type="button"
    onClick={() => setShowPreview(true)}
    className="w-1/2 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600
               text-white font-medium hover:shadow-lg transition"
  >
    👁 Preview
  </button>

  <button
    type="submit"
    className="w-1/2 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600
               text-white font-medium hover:shadow-lg transition"
  >
    {editId ? "Update Post" : "Publish Post"}
  </button>
</div>
            </div>
          </form>
        </div>

        {/* RIGHT – RECENT POSTS */}
        <div className=" rounded-xl h-130 overflow-scroll shadow-md p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
          <h3 className="text-lg font-semibold mb-2">
            Recent Blogs
          </h3>
          <input type="search" placeholder="Search blogs..."
          value={searchTerm}
          onChange={(e)=>setSearchTerm(e.target.value)}
          className="w-full mb-2 px-4 py-1 rounded-lg border dark:border-slate-700 
           focus:ring-2 focus:ring-blue-500 outline-none"/></div>

          {filteredPosts.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              No blog posts yet...
            </p>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map((post, index) => (
                <div
                  key={post._id}
                  className="flex items-center gap-4 p-3 rounded-lg shadow-md"
                >
                  <img
                    src={`${import.meta.env.VITE_BASE_URL}${post.image}`}
                    alt={post.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />

                  <div className="flex-1">
                    <small className="text-xs text-slate-400">
                      Post #{postList.length - index}
                    </small>
                    <h4 className="text-sm font-medium text-slate-800 dark:text-white truncate max-w-[150px]">
                      {post.title}
                    </h4>
                    {/* ✅ ADD IT HERE */}
      {/* <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(post.content),
        }}
      /> */}
                    {/* <p className="text-xs text-slate-500 dark:text-slate-400">
                      {post.author}
                    </p> */}
                    {/* Read More button */}
                    <div className="flex items-center gap-2 relative">
    <Link
      to={`/blog/${post._id}`} // static redirect
      className="self-start px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs"
    >
      Read More
    </Link>

    <Pencil
    onClick={()=>{
      setEditId(post._id);
      setPosts({
        title: post.title,
     // author: post.author,
      categories: post.categories,
      content: post.content,
      image: null,
      })
    }} className="w-5 h-5 text-green-500 hover:text-green-600 cursor-pointer"/>
    <Trash2
    onClick={async () =>{
      if(!window.confirm("Delete this Blog?")) return;

      try {
        await axios.delete(
        `${import.meta.env.VITE_BASE_URL}/api/blog/blogs/${post._id}`
      ); setPostList((prev) => prev.filter((p) => p._id !== post._id));
    } catch (error) {
      console.error("Delete failed", error);
    }
    }}
    className="w-5 h-5 text-red-500 hover:text-red-600 cursor-pointer"/> </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
      {showPreview && (
  <div className="fixed inset-0 z-50 bg-black/60 flex justify-center items-center p-4">
    <div className="bg-white dark:bg-slate-900 w-full max-w-4xl h-[90vh]
                    rounded-xl overflow-y-auto shadow-lg p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          🔍 Blog Preview
        </h2>
        <button
          onClick={() => setShowPreview(false)}
          className="text-red-500 hover:text-red-600 font-semibold"
        >
          ✕ Close
        </button>
      </div>

      {/* Blog Preview Content (same as live page) */}
      {posts.image && (
        <img
            src={
      typeof posts.image === "string"
        ? `${import.meta.env.VITE_BASE_URL}${posts.image}` // edit / published
        : URL.createObjectURL(posts.image)                 // preview
    }
          alt="Preview"
          className="w-full h-84 object-cover rounded-lg mb-6"
        />
      )}

      <h1 className="text-3xl font-bold mb-2 text-slate-800 dark:text-white">
        {posts.title || "Blog Title Preview"}
      </h1>

      <p className="text-sm text-slate-500 font-semibold mb-6">
        Category: {posts.categories || "Uncategorized"}
      </p>

      <article
        className="prose dark:prose-invert text-white max-w-none"
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(posts.content || "<p>Start writing…</p>"),
        }}
      />
    </div>
  </div>
)}

    </div>
  );
};

export default Blogs;
