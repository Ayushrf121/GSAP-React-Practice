import React from "react";

export default function Blog() {
  const blogs = [
    {
      title: "How Creative Agencies Build Strong Brands",
      desc: "Discover how modern creative agencies craft meaningful brands that stand out in a crowded digital world.",
      img: "https://images.unsplash.com/photo-1552664730-d307ca884978"
    },
    {
      title: "Design Trends That Will Shape 2026",
      desc: "From minimalism to immersive storytelling, explore the trends redefining digital experiences.",
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
    },
    {
      title: "Why Storytelling Matters in Branding",
      desc: "Strong brands are built on powerful stories that connect emotionally with their audience.",
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
    },
    {
      title: "Building Products Users Love",
      desc: "Learn the principles behind designing digital products that people actually enjoy using.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    }
  ];

  return (
    <section className="min-h-screen bg-black text-white px-6 md:px-16 py-24">

      {/* Page Title */}
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight">
          Blog
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          Insights, ideas and inspiration from our team about design,
          branding, technology and creativity.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

        {blogs.map((blog, index) => (
          <div
            key={index}
            className="group bg-[#111] rounded-xl overflow-hidden hover:scale-[1.03] transition duration-300"
          >

            {/* Image */}
            <div className="h-60 overflow-hidden">
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3 group-hover:text-[#D3FD50] transition">
                {blog.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {blog.desc}
              </p>

              <button className="mt-6 text-sm uppercase tracking-wide text-[#D3FD50]">
                Read More →
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}