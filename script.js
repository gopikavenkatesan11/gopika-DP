document.addEventListener("DOMContentLoaded", function () {
  const projectList = document.getElementById("project-list");

  // Example project data (could later be replaced with API or JSON file)
  const projects = [
    {
      title: "Project One",
      description: "A cool project that does amazing things.",
      link: "projects/project1.html"
    },
    {
      title: "Project Two",
      description: "Another awesome project.",
      link: "#"
    }
  ];

  projects.forEach(project => {
    const div = document.createElement("div");
    div.classList.add("project");
    div.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <a href="${project.link}">View Project</a>
    `;
    projectList.appendChild(div);
  });

  // Simple form submission handler (no backend)
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message sent! (Pretend it was sent)");
    this.reset();
  });
});
