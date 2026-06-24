/* ✅ Mobile Menu Toggle */
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


/* ✅ Booking Form Success Message */
const bookingForm = document.getElementById("bookingForm");
const successMsg = document.getElementById("successMsg");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  successMsg.innerHTML =
    "✅ Appointment Booked Successfully! ASM Beauty Parlour will contact you soon.";
  successMsg.classList.add("show");

  bookingForm.reset();

  // Auto-dismiss the success message after 5 seconds
  setTimeout(() => {
    successMsg.classList.remove("show");
  }, 5000);
});


/* ✅ Makeup Services Photo Gallery Modal & Local Storage Dynamic Uploads */
const galleryModal = document.getElementById("galleryModal");
const modalTitle = document.getElementById("modalTitle");
const modalGalleryGrid = document.getElementById("modalGalleryGrid");
const closeModal = document.getElementById("closeModal");
const addPhotoBtn = document.getElementById("addPhotoBtn");
const photoInput = document.getElementById("photoInput");

let currentActiveService = null;
let currentActiveDefaultImage = "";

// Open modal and show gallery when service card is clicked
const serviceCards = document.querySelectorAll(".service-card");
serviceCards.forEach(card => {
  card.addEventListener("click", () => {
    const serviceId = card.getAttribute("data-service");
    const serviceTitle = card.getAttribute("data-title");
    const defaultImage = card.getAttribute("data-default");

    currentActiveService = serviceId;
    currentActiveDefaultImage = defaultImage;

    modalTitle.textContent = serviceTitle;
    renderGallery();
    
    galleryModal.classList.add("show");
    document.body.style.overflow = "hidden"; // Prevent background scroll
  });
});

// Close modal interactions
closeModal.addEventListener("click", () => {
  galleryModal.classList.remove("show");
  document.body.style.overflow = "auto";
});

window.addEventListener("click", (e) => {
  if (e.target === galleryModal) {
    galleryModal.classList.remove("show");
    document.body.style.overflow = "auto";
  }
});

// Add Photo triggers file browser
addPhotoBtn.addEventListener("click", () => {
  photoInput.click();
});

// File upload handler
photoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const base64Image = event.target.result;
    saveUploadedPhoto(currentActiveService, base64Image);
    renderGallery();
    photoInput.value = ""; // Reset file input
  };
  reader.readAsDataURL(file);
});

// Render the photos in the active gallery modal
function renderGallery() {
  modalGalleryGrid.innerHTML = "";

  // 1. Render default image
  const defaultContainer = document.createElement("div");
  defaultContainer.className = "modal-img-container";
  const defaultImg = document.createElement("img");
  defaultImg.src = currentActiveDefaultImage;
  defaultImg.alt = "Default Preview";
  defaultContainer.appendChild(defaultImg);
  modalGalleryGrid.appendChild(defaultContainer);

  // 2. Render user-uploaded custom images
  const customPhotos = getUploadedPhotos(currentActiveService);
  customPhotos.forEach((photoDataUrl, index) => {
    const container = document.createElement("div");
    container.className = "modal-img-container";

    const img = document.createElement("img");
    img.src = photoDataUrl;
    img.alt = `Uploaded preview ${index + 1}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.title = "Delete Photo";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteUploadedPhoto(currentActiveService, index);
      renderGallery();
    });

    container.appendChild(img);
    container.appendChild(deleteBtn);
    modalGalleryGrid.appendChild(container);
  });
}

// Retrieve custom uploaded photos list from localStorage
function getUploadedPhotos(serviceId) {
  const allPhotos = JSON.parse(localStorage.getItem("asm_service_photos")) || {};
  return allPhotos[serviceId] || [];
}

// Save custom uploaded photo to localStorage
function saveUploadedPhoto(serviceId, base64Data) {
  const allPhotos = JSON.parse(localStorage.getItem("asm_service_photos")) || {};
  if (!allPhotos[serviceId]) {
    allPhotos[serviceId] = [];
  }
  allPhotos[serviceId].push(base64Data);
  localStorage.setItem("asm_service_photos", JSON.stringify(allPhotos));
}

// Delete custom uploaded photo from localStorage
function deleteUploadedPhoto(serviceId, index) {
  const allPhotos = JSON.parse(localStorage.getItem("asm_service_photos")) || {};
  if (allPhotos[serviceId]) {
    allPhotos[serviceId].splice(index, 1);
    localStorage.setItem("asm_service_photos", JSON.stringify(allPhotos));
  }
}


/* ✅ Before/After Slider Interaction */
const sliderInput = document.getElementById("sliderInput");
const afterImageContainer = document.getElementById("afterImageContainer");
const sliderLine = document.getElementById("sliderLine");

if (sliderInput && afterImageContainer && sliderLine) {
  sliderInput.addEventListener("input", (e) => {
    const value = e.target.value;
    afterImageContainer.style.width = `${value}%`;
    sliderLine.style.left = `${value}%`;
  });
}


/* ✅ Glam Estimator Pricing Calculator */
const estCheckboxes = document.querySelectorAll(".estimator-grid input[type='checkbox']");
const selectedCountDisp = document.getElementById("selectedCount");
const totalDurationDisp = document.getElementById("totalDuration");
const totalCostDisp = document.getElementById("totalCost");
const proceedToBookBtn = document.getElementById("proceedToBookBtn");

if (estCheckboxes.length > 0) {
  const updateEstimator = () => {
    let count = 0;
    let duration = 0;
    let cost = 0;

    estCheckboxes.forEach(checkbox => {
      if (checkbox.checked) {
        const card = checkbox.closest(".estimator-card");
        const price = parseInt(card.getAttribute("data-price")) || 0;
        const time = parseInt(card.getAttribute("data-time")) || 0;

        count++;
        duration += time;
        cost += price;
      }
    });

    selectedCountDisp.textContent = count;
    totalDurationDisp.textContent = `${duration} mins`;
    totalCostDisp.textContent = `₹${cost.toLocaleString("en-IN")}`;
    proceedToBookBtn.disabled = count === 0;
  };

  estCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", updateEstimator);
  });

  // Proceed button links Estimator to Booking Form
  proceedToBookBtn.addEventListener("click", () => {
    // Find first checked service to pre-populate in booking form
    let selectedServiceName = "";
    for (let checkbox of estCheckboxes) {
      if (checkbox.checked) {
        selectedServiceName = checkbox.closest(".estimator-card").getAttribute("data-service");
        break;
      }
    }

    if (selectedServiceName) {
      const selectElem = document.querySelector(".booking-form select");
      if (selectElem) {
        // Find matching option in select
        for (let option of selectElem.options) {
          if (option.text.trim() === selectedServiceName.trim()) {
            selectElem.value = option.value;
            break;
          }
        }
      }
    }

    // Scroll smoothly to Booking Form
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
      
      // Temporary glow highlight on Booking Form
      const bookingFormElem = document.getElementById("bookingForm");
      if (bookingFormElem) {
        bookingFormElem.style.boxShadow = "0 0 20px rgba(219, 39, 119, 0.4)";
        setTimeout(() => {
          bookingFormElem.style.boxShadow = "";
        }, 2000);
      }
    }
  });
}


/* ✅ FAQ Accordion Expand/Collapse */
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
  question.addEventListener("click", () => {
    const parentItem = question.closest(".faq-item");
    const isActive = parentItem.classList.contains("active");

    // Close all other items (Accordion behavior)
    document.querySelectorAll(".faq-item").forEach(item => {
      item.classList.remove("active");
    });

    // Toggle active state
    if (!isActive) {
      parentItem.classList.add("active");
    }
  });
});


/* ✅ Client Testimonial Reviews Rendering & Submission */
const reviewsContainer = document.getElementById("reviewsContainer");
const writeReviewBtn = document.getElementById("writeReviewBtn");
const reviewModal = document.getElementById("reviewModal");
const closeReviewModal = document.getElementById("closeReviewModal");
const reviewForm = document.getElementById("reviewForm");
const starRatingInput = document.getElementById("starRatingInput");
const reviewStars = starRatingInput ? starRatingInput.querySelectorAll("i") : [];

let selectedRating = 5;

const defaultReviews = [
  {
    name: "Priya Rajan",
    role: "Bridal Makeup Client",
    stars: 5,
    text: "ASM Beauty Parlour made me look and feel like a royal princess on my wedding day! The HD makeup was completely flawless, light-weight, and lasted beautifully for over 14 hours. Everyone loved the look!"
  },
  {
    name: "Ananya Sharma",
    role: "Engagement Makeup Client",
    stars: 5,
    text: "I booked them for my engagement and reception. They listened to exactly what I wanted and created a stunning, soft-glam look that was perfectly suited to my dress. Highly recommend their services!"
  },
  {
    name: "Divya Krishnan",
    role: "Saree Draping & Party Client",
    stars: 5,
    text: "The saree draping was absolutely perfect and didn't move an inch the whole evening! Combined with the Airbrush makeup, the photos came out stunning. The staff is extremely polite and professional."
  }
];

if (writeReviewBtn && reviewModal && closeReviewModal) {
  writeReviewBtn.addEventListener("click", () => {
    reviewModal.classList.add("show");
    document.body.style.overflow = "hidden";
    resetReviewForm();
  });

  closeReviewModal.addEventListener("click", () => {
    reviewModal.classList.remove("show");
    document.body.style.overflow = "auto";
  });

  window.addEventListener("click", (e) => {
    if (e.target === reviewModal) {
      reviewModal.classList.remove("show");
      document.body.style.overflow = "auto";
    }
  });
}

function resetReviewForm() {
  if (reviewForm) reviewForm.reset();
  selectedRating = 5;
  updateStarDisplay(selectedRating);
}

if (reviewStars.length > 0) {
  reviewStars.forEach(star => {
    star.addEventListener("click", () => {
      selectedRating = parseInt(star.getAttribute("data-rating")) || 5;
      updateStarDisplay(selectedRating);
    });

    star.addEventListener("mouseover", () => {
      const hoverVal = parseInt(star.getAttribute("data-rating")) || 5;
      reviewStars.forEach(s => {
        const sVal = parseInt(s.getAttribute("data-rating")) || 1;
        if (sVal <= hoverVal) {
          s.classList.add("hovered");
        } else {
          s.classList.remove("hovered");
        }
      });
    });

    star.addEventListener("mouseout", () => {
      reviewStars.forEach(s => s.classList.remove("hovered"));
    });
  });
}

function updateStarDisplay(rating) {
  if (reviewStars.length === 0) return;
  reviewStars.forEach(s => {
    const sVal = parseInt(s.getAttribute("data-rating")) || 1;
    if (sVal <= rating) {
      s.className = "fas fa-star selected";
    } else {
      s.className = "far fa-star";
    }
  });
}

if (reviewForm) {
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameVal = document.getElementById("reviewName").value.trim();
    const serviceVal = document.getElementById("reviewService").value.trim();
    const textVal = document.getElementById("reviewText").value.trim();

    if (!nameVal || !serviceVal || !textVal) return;

    const newReview = {
      name: nameVal,
      role: serviceVal,
      stars: selectedRating,
      text: textVal,
      custom: true
    };

    saveCustomReview(newReview);
    renderAllReviews();

    reviewModal.classList.remove("show");
    document.body.style.overflow = "auto";
    resetReviewForm();

    alert("Thank you for your feedback! Your review has been submitted successfully.");
  });
}

function getCustomReviews() {
  return JSON.parse(localStorage.getItem("asm_custom_reviews")) || [];
}

function saveCustomReview(review) {
  const customReviews = getCustomReviews();
  customReviews.unshift(review);
  localStorage.setItem("asm_custom_reviews", JSON.stringify(customReviews));
}

function deleteCustomReview(index) {
  const customReviews = getCustomReviews();
  customReviews.splice(index, 1);
  localStorage.setItem("asm_custom_reviews", JSON.stringify(customReviews));
}

function renderAllReviews() {
  if (!reviewsContainer) return;
  reviewsContainer.innerHTML = "";

  const customReviews = getCustomReviews();
  const allReviews = [...customReviews, ...defaultReviews];

  allReviews.forEach((review, index) => {
    const card = document.createElement("div");
    card.className = "review-card";

    const starsDiv = document.createElement("div");
    starsDiv.className = "review-stars";
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement("i");
      star.className = i <= review.stars ? "fas fa-star" : "far fa-star";
      starsDiv.appendChild(star);
    }
    card.appendChild(starsDiv);

    const textP = document.createElement("p");
    textP.className = "review-text";
    textP.textContent = `"${review.text}"`;
    card.appendChild(textP);

    const clientDiv = document.createElement("div");
    clientDiv.className = "review-client";

    const avatar = document.createElement("div");
    avatar.className = "client-avatar";
    avatar.textContent = (review.name.charAt(0) || "C").toUpperCase();
    clientDiv.appendChild(avatar);

    const info = document.createElement("div");
    info.className = "client-info";
    const nameH4 = document.createElement("h4");
    nameH4.textContent = review.name;
    const roleSpan = document.createElement("span");
    roleSpan.textContent = review.role;
    info.appendChild(nameH4);
    info.appendChild(roleSpan);
    clientDiv.appendChild(info);

    clientDiv.appendChild(info);
    card.appendChild(clientDiv);

    if (review.custom) {
      card.style.position = "relative";
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
      deleteBtn.title = "Delete Review";
      deleteBtn.style.position = "absolute";
      deleteBtn.style.top = "15px";
      deleteBtn.style.right = "15px";

      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteCustomReview(index);
        renderAllReviews();
      });
      card.appendChild(deleteBtn);
    }

    reviewsContainer.appendChild(card);
  });
}

// Initialize on page load
renderAllReviews();
updateStarDisplay(5);
