"use client";

import { useEffect, useState } from "react";

export default function AboutPage() {
//       const team = [
//     {
//       name: "Rohit Singh",
//       role: "Frontend & Backend Developer",
//       photo: "/team/rohit.jpg", // replace with real image paths
//       linkedin: "https://www.linkedin.com/in/rohit-singh-7b390821b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
//       github: "https://github.com/RohitS08",
//     },
//     {
//       name: "Siddharth Surve",
//       role: "Backend & DevOps Engineer",
//       photo: "/team/siddharth.jpg",
//       linkedin: "https://www.linkedin.com/in/siddharth-surve-365b39234?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
//       github: "https://github.com/dev-siddharths",
//     },
//     {
//       name: "Aniket Bhure",
//       role: "Frontend & UI/UX Designer",
//       photo: "/team/aniket.jpg",
//       linkedin: "https://www.linkedin.com/in/aniket-bhure-440797142?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
//       github: "https://github.com/AniketBhure",
//     },
//   ];
  const githubUsers = [
    "RohitS08",  
    "dev-siddharths",
    "AniketBhure",
  ];

  const [team, setTeam] = useState([]);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const profiles = await Promise.all(
          githubUsers.map(async (username) => {
            const res = await fetch(`https://api.github.com/users/${username}`);
            const data = await res.json();
            return {
              name: data.name || data.login,
              role: data.bio || "Developer", // you can update default roles if bio is empty
              photo: data.avatar_url,
              github: data.html_url,
              linkedin: "#", // optional, add manually if needed
            };
          })
        );
        setTeam(profiles);
      } catch (err) {
        console.error("Failed to fetch GitHub profiles:", err);
      }
    };

    fetchProfiles();
  }, []);

  return (
    <div className="flex flex-col items-center px-6 py-16 bg-gradient-to-b from-blue-50 via-blue-100 to-white min-h-screen">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8">
        About Us
      </h1>
      <p className="max-w-2xl text-center text-gray-700 text-lg mb-16">
        We are a passionate team of developers building{" "}
        <span className="font-semibold text-blue-700">GeoPulse</span> — a hyperlocal news platform that keeps you updated with what's happening around you.
      </p>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl w-full">
        {team.length === 0 ? (
          <p className="text-gray-500 col-span-3 text-center">Loading team...</p>
        ) : (
          team.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition duration-300"
            >
              <img
                src={member.photo}
                alt={member.name}
                className="w-32 h-32 object-cover rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
              <p className="text-gray-600 mb-4">{member.role}</p>
              <div className="flex gap-4">
                {member.linkedin !== "#" && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    LinkedIn
                  </a>
                )}
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 hover:text-gray-900"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      <footer className="mt-32 mb-10 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} GeoPulse. All rights reserved.
      </footer>
    </div>
  );
}
