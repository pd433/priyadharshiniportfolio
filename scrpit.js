const certifications = [
  "AWS Cloud Computing - Great Learning",
  "Naan Mudhalvan Program - Lanquil Platform"
];

const skills = [
  "Cloud Computing Fundamentals",
  "AWS Services and Architecture",
  "Web Development (HTML, CSS, JavaScript)",
  "Responsive Web Design",
  "Basic Networking Concepts"
];

// Populate Certifications list
const certList = document.getElementById('certList');
certifications.forEach(cert => {
  const li = document.createElement('li');
  li.textContent = cert;
  certList.appendChild(li);
});

// Populate Skills list
const skillsList = document.getElementById('skillsList');
skills.forEach(skill => {
  const li = document.createElement('li');
  li.textContent = skill;
  skillsList.appendChild(li);
});
