// TASK A2: Implement GET with fetch (Random User)

// 0) Access HTML elements
const loadUserBtn = document.getElementById("btnLoad");
const statusDiv = document.getElementById("status");
const resultDiv = document.getElementById("result");

// 1) Add click event listener
loadUserBtn.addEventListener("click", async () => {
  // 2) UI state: show loading + disable button
  statusDiv.textContent = "Loading...";
  loadUserBtn.disabled = true;

  // 3) Hide previous result
  resultDiv.classList.add("hidden");
  resultDiv.innerHTML = "";

  try {
    // 4) Fetch random user data
    const res = await fetch("https://randomuser.me/api/");

    // 5) Check res.ok
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    // 6) Parse JSON
    const data = await res.json();
    const user = data.results[0];

    // 7) Render name + email + avatar
    resultDiv.innerHTML = `
      <div class="flex items-center gap-4">
        <img src="${user.picture.medium}" alt="User avatar" class="rounded-full" />
        <div>
          <p class="font-semibold">
            ${user.name.first} ${user.name.last}
          </p>
          <p class="text-sm text-gray-600">
            ${user.email}
          </p>
        </div>
      </div>
    `;

    // 8) Show result area
    resultDiv.classList.remove("hidden");

    // 9) Status success
    statusDiv.textContent = "Loaded successfully.";
  } catch (err) {
    // 10) Status error
    statusDiv.textContent = `Error: ${err.message}`;
  } finally {
    // 11) Re-enable button
    loadUserBtn.disabled = false;
  }
  const clearBtn = document.getElementById("btnClear");

  clearBtn.addEventListener("click", () => {
  statusDiv.textContent = "";
  resultDiv.innerHTML = "";
  resultDiv.classList.add("hidden");
});

});
