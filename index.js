
const card         = document.getElementById("quote-card");
const loadingEl    = document.getElementById("loading");
const quoteContent = document.getElementById("quote-content");
const quoteTextEl  = document.getElementById("quote-text");
const quoteAuthorEl= document.getElementById("quote-author");
const errorEl      = document.getElementById("error-state");
const fetchBtn     = document.getElementById("fetch-btn");


async function fetchQuote() {
  
  showLoading();

  try {
    const response = await fetch("http://127.0.0.1:8000/quote");

    
    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    
    quoteTextEl.textContent   = data.quote;
    quoteAuthorEl.textContent = "— " + data.author;

    showQuote();

  } catch (error) {
    
    console.error("Failed to fetch quote:", error);
    showError();
  }
}




function showLoading() {
  fetchBtn.disabled = true;       
  card.classList.remove("visible");

  loadingEl.classList.remove("hidden");
  quoteContent.classList.add("hidden");
  errorEl.classList.add("hidden");
}


function showQuote() {
  loadingEl.classList.add("hidden");
  errorEl.classList.add("hidden");

  quoteContent.classList.remove("hidden");

  
  setTimeout(() => card.classList.add("visible"), 20);

  fetchBtn.disabled = false;
}


function showError() {
  loadingEl.classList.add("hidden");
  quoteContent.classList.add("hidden");

  errorEl.classList.remove("hidden");
  card.classList.add("visible");  

  fetchBtn.disabled = false;
}




fetchBtn.addEventListener("click", fetchQuote);


window.addEventListener("load", fetchQuote);
