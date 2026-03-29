// 🔥 WAIT FOR DOM
document.addEventListener("DOMContentLoaded", () => {
  // ================= DATA =================
  const products = [
    { name: "Headphones", platforms: ["Amazon", "Flipkart"] },
    { name: "Smart Watch", platforms: ["Amazon"] },
  ];

  const reviews = [
    {
      product: "Headphones",
      platform: "Amazon",
      rating: 5,
      text: "Amazing sound quality!",
    },
    {
      product: "Headphones",
      platform: "Flipkart",
      rating: 4,
      text: "Good but battery average.",
    },
    {
      product: "Headphones",
      platform: "Amazon",
      rating: 3,
      text: "Okay product.",
    },
    {
      product: "Headphones",
      platform: "Meesho",
      rating: 2,
      text: "Battery drains fast.",
    },
    {
      product: "Headphones",
      platform: "Amazon",
      rating: 1,
      text: "Worst experience.",
    },

    {
      product: "Smart Watch",
      platform: "Amazon",
      rating: 5,
      text: "Very stylish!",
    },
    {
      product: "Smart Watch",
      platform: "Flipkart",
      rating: 4,
      text: "Nice features.",
    },
    {
      product: "Smart Watch",
      platform: "Amazon",
      rating: 3,
      text: "Average performance.",
    },
    {
      product: "Smart Watch",
      platform: "Meesho",
      rating: 2,
      text: "Laggy UI.",
    },
    {
      product: "Smart Watch",
      platform: "Amazon",
      rating: 1,
      text: "Stopped working.",
    },

    {
      product: "Bluetooth Speaker",
      platform: "Amazon",
      rating: 5,
      text: "Loud and clear!",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Flipkart",
      rating: 4,
      text: "Good bass.",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Amazon",
      rating: 3,
      text: "Decent.",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Meesho",
      rating: 2,
      text: "Low volume.",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Amazon",
      rating: 1,
      text: "Bad quality.",
    },

    {
      product: "Power Bank",
      platform: "Amazon",
      rating: 5,
      text: "Fast charging!",
    },
    {
      product: "Power Bank",
      platform: "Flipkart",
      rating: 4,
      text: "Good backup.",
    },
    { product: "Power Bank", platform: "Amazon", rating: 3, text: "Average." },
    {
      product: "Power Bank",
      platform: "Meesho",
      rating: 2,
      text: "Heating issue.",
    },
    {
      product: "Power Bank",
      platform: "Amazon",
      rating: 1,
      text: "Not working.",
    },

    { product: "Earbuds", platform: "Amazon", rating: 5, text: "Perfect fit!" },
    {
      product: "Earbuds",
      platform: "Flipkart",
      rating: 4,
      text: "Good sound.",
    },
    { product: "Earbuds", platform: "Amazon", rating: 3, text: "Okayish." },
    {
      product: "Earbuds",
      platform: "Meesho",
      rating: 2,
      text: "Connectivity issue.",
    },
    {
      product: "Earbuds",
      platform: "Amazon",
      rating: 1,
      text: "Stopped working.",
    },

    // repeat pattern for volume
    { product: "Headphones", platform: "Amazon", rating: 5, text: "Loved it!" },
    {
      product: "Headphones",
      platform: "Flipkart",
      rating: 4,
      text: "Worth price.",
    },
    { product: "Headphones", platform: "Amazon", rating: 3, text: "Not bad." },
    {
      product: "Headphones",
      platform: "Meesho",
      rating: 2,
      text: "Poor build.",
    },
    { product: "Headphones", platform: "Amazon", rating: 1, text: "Very bad." },

    {
      product: "Smart Watch",
      platform: "Amazon",
      rating: 5,
      text: "Excellent!",
    },
    {
      product: "Smart Watch",
      platform: "Flipkart",
      rating: 4,
      text: "Nice UI.",
    },
    { product: "Smart Watch", platform: "Amazon", rating: 3, text: "Normal." },
    {
      product: "Smart Watch",
      platform: "Meesho",
      rating: 2,
      text: "Slow response.",
    },
    { product: "Smart Watch", platform: "Amazon", rating: 1, text: "Broken." },

    {
      product: "Bluetooth Speaker",
      platform: "Amazon",
      rating: 5,
      text: "Awesome!",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Flipkart",
      rating: 4,
      text: "Nice sound.",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Amazon",
      rating: 3,
      text: "Fine.",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Meesho",
      rating: 2,
      text: "Distortion.",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Amazon",
      rating: 1,
      text: "Bad.",
    },

    { product: "Power Bank", platform: "Amazon", rating: 5, text: "Best!" },
    {
      product: "Power Bank",
      platform: "Flipkart",
      rating: 4,
      text: "Works well.",
    },
    { product: "Power Bank", platform: "Amazon", rating: 3, text: "Average." },
    {
      product: "Power Bank",
      platform: "Meesho",
      rating: 2,
      text: "Not durable.",
    },
    { product: "Power Bank", platform: "Amazon", rating: 1, text: "Dead." },

    { product: "Earbuds", platform: "Amazon", rating: 5, text: "Fantastic!" },
    { product: "Earbuds", platform: "Flipkart", rating: 4, text: "Nice." },
    { product: "Earbuds", platform: "Amazon", rating: 3, text: "Okay." },
    { product: "Earbuds", platform: "Meesho", rating: 2, text: "Noise issue." },
    { product: "Earbuds", platform: "Amazon", rating: 1, text: "Bad." },

    // more realistic mix
    {
      product: "Headphones",
      platform: "Amazon",
      rating: 5,
      text: "Super quality!",
    },
    {
      product: "Headphones",
      platform: "Flipkart",
      rating: 4,
      text: "Nice design.",
    },
    {
      product: "Headphones",
      platform: "Amazon",
      rating: 2,
      text: "Uncomfortable.",
    },
    {
      product: "Headphones",
      platform: "Amazon",
      rating: 1,
      text: "Broken piece.",
    },

    {
      product: "Smart Watch",
      platform: "Flipkart",
      rating: 5,
      text: "Very useful!",
    },
    {
      product: "Smart Watch",
      platform: "Amazon",
      rating: 4,
      text: "Good tracking.",
    },
    {
      product: "Smart Watch",
      platform: "Amazon",
      rating: 2,
      text: "Battery weak.",
    },
    { product: "Smart Watch", platform: "Meesho", rating: 1, text: "Stopped." },

    {
      product: "Bluetooth Speaker",
      platform: "Flipkart",
      rating: 5,
      text: "Loud!",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Amazon",
      rating: 4,
      text: "Good.",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Amazon",
      rating: 2,
      text: "Low bass.",
    },
    {
      product: "Bluetooth Speaker",
      platform: "Meesho",
      rating: 1,
      text: "Poor.",
    },

    { product: "Power Bank", platform: "Flipkart", rating: 5, text: "Fast!" },
    {
      product: "Power Bank",
      platform: "Amazon",
      rating: 4,
      text: "Works fine.",
    },
    { product: "Power Bank", platform: "Amazon", rating: 2, text: "Heating." },
    { product: "Power Bank", platform: "Meesho", rating: 1, text: "Dead." },

    {
      product: "Earbuds",
      platform: "Flipkart",
      rating: 5,
      text: "Best sound!",
    },
    { product: "Earbuds", platform: "Amazon", rating: 4, text: "Nice." },
    {
      product: "Earbuds",
      platform: "Amazon",
      rating: 2,
      text: "Connectivity issue.",
    },
    { product: "Earbuds", platform: "Meesho", rating: 1, text: "Bad." },
  ];

  // ================= STATS =================
  function calculateStats() {
    let total = reviews.length;

    let positive = reviews.filter((r) => r.rating === 5).length;
    let average = reviews.filter((r) => r.rating >= 3 && r.rating <= 4).length;
    let negative = reviews.filter((r) => r.rating <= 2).length;

    document.getElementById("positivePercent").innerText =
      ((positive / total) * 100).toFixed(1) + "%";
    document.getElementById("averagePercent").innerText =
      ((average / total) * 100).toFixed(1) + "%";
    document.getElementById("negativePercent").innerText =
      ((negative / total) * 100).toFixed(1) + "%";

    return { positive, average, negative };
  }

  // ================= CHART =================
  let chart;

  function createChart(stats) {
    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("reviewChart"), {
      type: "doughnut",
      data: {
        labels: ["Positive", "Average", "Negative"],
        datasets: [
          {
            data: [stats.positive, stats.average, stats.negative],
            backgroundColor: ["#22c55e", "#facc15", "#ef4444"],
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: "white" },
          },
          datalabels: {
            color: "#fff",
            font: { weight: "bold", size: 14 },
            formatter: (value) => value,
          },
        },
      },
      plugins: [ChartDataLabels],
    });
  }

  // ================= REVIEWS =================
  function displayReviews() {
    const filter = document.getElementById("ratingFilter").value;
    const search = document.getElementById("searchInput").value.toLowerCase();

    const container = document.getElementById("reviewsContainer");
    container.innerHTML = "";

    const filtered = reviews.filter(
      (r) => r.rating == filter && r.text.toLowerCase().includes(search),
    );

    filtered.forEach((r) => {
      const div = document.createElement("div");
      div.classList.add("review");

      div.innerHTML = `
                <div class="review-top">
                    <span class="product-badge">${r.product}</span>
                    <span class="platform">${r.platform}</span>
                    <span class="stars">${"⭐".repeat(r.rating)}</span>
                </div>
                <p>${r.text}</p>
            `;

      container.appendChild(div);
    });
  }

  // ================= MODAL =================
  const modal = document.getElementById("reviewModal");
  const openBtn = document.getElementById("openModal");
  const closeBtn = document.getElementById("closeModal");
  const addBtn = document.getElementById("addProductBtn");

  // OPEN MODAL
  openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  // CLOSE MODAL
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // CLICK OUTSIDE CLOSE
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  // ADD PRODUCT PLATFORM
  addBtn.addEventListener("click", () => {
    const productName = document.getElementById("productInput").value.trim();
    const platformName = document.getElementById("platformInput").value.trim();

    if (!productName || !platformName) {
      alert("Fill all fields");
      return;
    }

    let existing = products.find((p) => p.name === productName);

    if (existing) {
      if (!existing.platforms.includes(platformName)) {
        existing.platforms.push(platformName);
      }
    } else {
      products.push({
        name: productName,
        platforms: [platformName],
      });
    }

    // CLEAR INPUTS
    document.getElementById("productInput").value = "";
    document.getElementById("platformInput").value = "";

    modal.style.display = "none";

    console.log("Updated Products:", products);
  });

  // ================= AI SUMMARY =================
  function generateSummary() {
    document.getElementById("aiSummary").innerText =
      "Customers are generally satisfied, but some complaints exist across platforms.";
  }

  // ================= EVENTS =================
  document
    .getElementById("ratingFilter")
    .addEventListener("change", displayReviews);
  document
    .getElementById("searchInput")
    .addEventListener("input", displayReviews);

  // ================= INIT =================
  const stats = calculateStats();
  createChart(stats);
  displayReviews();
  generateSummary();
});
