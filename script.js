// ====== Course Data ======
const courses = [
  {
    id: 1,
    title: "Web Development",
    instructor: "John Doe",
    duration: "6 Weeks",
    description: "Learn HTML, CSS, and JavaScript to build modern websites.",
    image: "assets/images/webdev.jpg"
  },
  {
    id: 2,
    title: "Data Structures",
    instructor: "Jane Smith",
    duration: "8 Weeks",
    description: "Master arrays, linked lists, trees, graphs, and algorithms.",
    image: "assets/images/dsa.jpg"
  },
  {
    id: 3,
    title: "Python Programming",
    instructor: "Alice Johnson",
    duration: "5 Weeks",
    description: "Introductory Python course covering basics and OOP.",
    image: "assets/images/python.jpg"
  },
  {
    id: 4,
    title: "Machine Learning",
    instructor: "David Lee",
    duration: "10 Weeks",
    description: "Hands-on ML algorithms with Python and Scikit-learn.",
    image: "assets/images/ml.jpg"
  }
];

// ====== Local Storage Utilities ======
function getRegisteredCourses() {
  return JSON.parse(localStorage.getItem("registeredCourses")) || [];
}
function saveRegisteredCourses(courses) {
  localStorage.setItem("registeredCourses", JSON.stringify(courses));
}

// ====== Render All Courses ======
function renderCourses(containerId, showRegister = true) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${course.image}" alt="${course.title}" class="course-img">
      <div style="color:#0f172a;">
        <h3>${course.title}</h3>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <p><strong>Duration:</strong> ${course.duration}</p>
        <p>${course.description}</p>
        ${showRegister ? `<button onclick="registerCourse(${course.id})" class="btn">Register</button>` : ""}
      </div>
    `;
    container.appendChild(card);
  });
}

// ====== Render Popular Courses (Home Page) ======
function renderPopularCourses() {
  const container = document.getElementById("popular-courses");
  if (!container) return;

  container.innerHTML = "";
  courses.slice(0, 2).forEach(course => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${course.image}" alt="${course.title}" class="course-img">
      <div style="color:#0f172a;">
        <h3>${course.title}</h3>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <p>${course.description}</p>
        <a href="courses.html" class="btn-small">View All</a>
      </div>
    `;
    container.appendChild(card);
  });
}

// ====== Register Course ======
function registerCourse(courseId) {
  const course = courses.find(c => c.id === courseId);
  let registered = getRegisteredCourses();

  if (registered.find(c => c.id === courseId)) {
    alert("You are already registered for this course!");
    return;
  }

  registered.push(course);
  saveRegisteredCourses(registered);
  alert(`Successfully registered for ${course.title}`);
}

// ====== Render My Courses ======
function renderMyCourses() {
  const container = document.getElementById("my-course-list");
  if (!container) return;

  const registered = getRegisteredCourses();
  container.innerHTML = "";

  if (registered.length === 0) {
    container.innerHTML = "<p>You have not registered for any courses yet.</p>";
    return;
  }

  registered.forEach(course => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${course.image}" alt="${course.title}" class="course-img">
      <div style="color:#0f172a;">
        <h3>${course.title}</h3>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <p><strong>Duration:</strong> ${course.duration}</p>
        <button onclick="removeCourse(${course.id})" class="btn secondary">Remove</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// ====== Remove Course ======
function removeCourse(courseId) {
  let registered = getRegisteredCourses();
  registered = registered.filter(c => c.id !== courseId);
  saveRegisteredCourses(registered);
  renderMyCourses();
}

// ====== Contact Form Validation ======
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("Enter a valid email address.");
      return;
    }

    alert("Message sent successfully!");
    contactForm.reset();
  });
}

// ====== Page-Specific Rendering ======
document.addEventListener("DOMContentLoaded", () => {
  renderCourses("course-list");
  renderPopularCourses();
  renderMyCourses();
});