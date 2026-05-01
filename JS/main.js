async function shortenUrl() {
  // 1. Fixed the syntax here: removed the empty {} and rogue braces
  console.log("Button clicked!"); 
  
  const input = document.getElementById("urlInput");
  const errorMsg = document.querySelector(".error-msg");
  const list = document.getElementById("resultsList");
  
  const url = input.value.trim();

  // 2. Basic Validation
  if (!url) {
    input.classList.add("border", "border-danger");
    errorMsg.classList.remove("d-none");
    return;
  }

  input.classList.remove("border", "border-danger");
  errorMsg.classList.add("d-none");

  try {
    // Using is.gd with CORS proxy
    const proxyUrl = "https://corsproxy.io/?";
    const response = await fetch(proxyUrl + encodeURIComponent(`https://is.gd/create.php?format=simple&url=${encodeURIComponent(url)}`));
    const shortUrl = await response.text();

    // 4. UI Construction
    const item = document.createElement("div");
    item.className = "result-item d-flex justify-content-between align-items-center p-3 mb-2 bg-light rounded";

    item.innerHTML = `
      <span class="original-url text-truncate" style="max-width: 250px;">${url}</span>
      <div class="d-flex align-items-center gap-3">
        <a href="${shortUrl}" target="_blank" class="short-url text-primary">${shortUrl}</a>
        <button class="btn btn-sm btn-primary btn-copy">Copy</button>
      </div>
    `;

    // 5. Copy Logic
    const btn = item.querySelector(".btn-copy");
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(shortUrl);
      btn.textContent = "Copied!";
      btn.classList.replace("btn-primary", "btn-success");
      
      setTimeout(() => {
        btn.textContent = "Copy";
        btn.classList.replace("btn-success", "btn-primary");
      }, 2000);
    });

    list.prepend(item);
    input.value = "";

  } catch (error) {
    alert("Shortener API failed. Check console for details.");
    console.error("API Error:", error);
  }
}

// Event Listener for Enter Key
document.getElementById("urlInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter") shortenUrl();
});