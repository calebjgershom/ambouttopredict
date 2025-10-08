document.addEventListener("DOMContentLoaded", () => {
  // Career lists
  const professionalCareers = [
    "Software Engineer", "Data Scientist", "Product Manager", "Civil Engineer",
    "Mechanical Engineer", "Electrical Engineer", "Doctor", "Nurse", "Psychologist",
    "Teacher", "Professor", "Entrepreneur", "Lawyer", "Financial Advisor",
    "Business Analyst", "Architect", "Research Scientist", "AI Specialist", "Web Developer",
    "Consultant"
  ];

  const funCareers = [
    "Actor", "Musician", "Writer", "Journalist", "Artist", "Graphic Designer",
    "Marketing Specialist", "Animator", "Photographer", "Chef", "Pilot",
    "Event Planner", "Counselor", "Philosopher", "Humanitarian Worker",
    "Fashion Designer", "Astronomer", "Athlete", "Environmental Scientist"
  ];

  // INDEX.HTML
  const form = document.getElementById("careerForm");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const data = {
        name: form.name.value.trim(),
        age: parseInt(form.age.value),
        taskType: form.taskType.value,
        decisionStyle: form.decisionStyle.value,
        workEnv: form.workEnv.value,
        risk: form.risk.value,
        interest: form.interest.value
      };

      if (!data.name || !data.age) {
        alert("Please enter your name and age.");
        return;
      }

      localStorage.setItem("userData", JSON.stringify(data));
      window.location.href = "result.html";
    });
  }

  // RESULT.HTML
  const loading = document.getElementById("loading");
  const resultContent = document.getElementById("resultContent");
  const summaryEl = document.getElementById("summary");
  const statsEl = document.getElementById("stats");
  const careersEl = document.getElementById("careers");

  if (resultContent) {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData) {
      alert("No data found. Please fill the form first.");
      window.location.href = "index.html";
    }

    function generateStats() {
      return {
        creativity: Math.floor(Math.random() * 40) + 60,
        logic: Math.floor(Math.random() * 40) + 50,
        leadership: Math.floor(Math.random() * 40) + 45,
        adaptability: Math.floor(Math.random() * 40) + 55,
        riskTaking: Math.floor(Math.random() * 40) + 50
      };
    }

    function generateCareer() {
      let list = userData.age > 25 ? professionalCareers : funCareers;
      let shuffled = list.sort(() => 0.5 - Math.random());
      return shuffled[0]; // pick one career only
    }

    function generateSummary(data) {
      if (data.age > 25) {
        return `Hello ${data.name}, based on your profile, you have strong capabilities and a balanced approach. You might excel in careers that match your analytical, creative, and social skills.`;
      } else {
        return `Hey ${data.name}! Our AI thinks you're adventurous and full of energy. Expect exciting paths ahead, from creative ventures to tech explorations!`;
      }
    }

    // Simulate AI thinking
    setTimeout(() => {
      loading.style.display = "none";
      resultContent.style.display = "block";

      // Summary
      summaryEl.innerText = generateSummary(userData);

      // Stats
      const stats = generateStats();
      for (const [key, value] of Object.entries(stats)) {
        const statDiv = document.createElement("div");
        statDiv.classList.add("stat-bar");

        const statFill = document.createElement("div");
        statFill.classList.add("stat-fill");

        // Assign color class
        switch (key) {
          case "creativity": statFill.classList.add("stat-creativity"); break;
          case "logic": statFill.classList.add("stat-logic"); break;
          case "leadership": statFill.classList.add("stat-leadership"); break;
          case "adaptability": statFill.classList.add("stat-adaptability"); break;
          case "riskTaking": statFill.classList.add("stat-riskTaking"); break;
        }

        statFill.innerText = `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}%`;
        statDiv.appendChild(statFill);
        statsEl.appendChild(statDiv);

        // Animate bars
        setTimeout(() => {
          statFill.style.width = value + "%";
        }, 100);
      }

      // Predicted Career
      const bestCareer = generateCareer();
      careersEl.innerText = `Predicted Career Path: ${bestCareer}`;

    }, 2000);
  }
});
