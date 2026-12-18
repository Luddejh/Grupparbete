const activities = [
    {
        id: 1,
        name: "Biljard",
        category: "Sport",
        description: "Lite precision. Mycket prestige.",
        price: 150,
        availableSeats: 12
    },
    {
        id: 2,
        name: "Bowling",
        category: "Sport",
        description: "Slå en strike för en bättre kväll.",
        price: 180,
        availableSeats: 8
    },
    {
        id: 3,
        name: "Shuffleboard",
        category: "Spel",
        description: "Enkelt att börja. Svårt att sluta.",
        price: 120,
        availableSeats: 6
    }
];


let bookings = [];

let nextBookingId = 1;



const activityList = document.getElementById("activity-list");

const bookingList = document.getElementById("booking-list");

const bookingCount = document.getElementById("booking-count");

const totalPrice = document.getElementById("total-price");

const feedback = document.getElementById("feedback");

const categoryFilter = document.getElementById("category-filter");



function renderActivities() {

    activityList.innerHTML = "";

    // Get selected category
    const selectedCategory = categoryFilter.value;

    // Filter activities
    const filteredActivities = activities.filter(activity => {

        return selectedCategory === "all" ||
               activity.category === selectedCategory;

    });

    if (filteredActivities.length === 0) {

        activityList.textContent = "Inga aktiviteter hittades.";

        return;
    }


    filteredActivities.forEach(activity => {

        const card = document.createElement("article");

        card.classList.add("activity-card");

        card.dataset.id = activity.id;

        card.innerHTML = `

            <div class="activity-number">
                ${String(activity.id).padStart(2, "0")}
            </div>

            <div class="activity-info">

                <span class="activity-category">
                    ${activity.category.toUpperCase()}
                </span>

                <h3>${activity.name}</h3>

                <p class="activity-description">
                    ${activity.description}
                </p>

            </div>


            <div class="activity-price">

                <strong>${activity.price} kr</strong>

                <span>per person</span>

                <span class="available-seats">
                    ● ${activity.availableSeats} lediga platser
                </span>

            </div>


            <div class="booking-controls">

                <label for="quantity-${activity.id}">
                    Antal platser
                </label>

                <div class="quantity-control">

                    <button
                        type="button"
                        class="quantity-minus"
                        aria-label="Minska antal">
                        −
                    </button>

                    <input
                        type="number"
                        id="quantity-${activity.id}"
                        class="quantity"
                        value="1"
                        min="1"
                        max="${activity.availableSeats}"
                        step="1"
                        aria-label="Antal platser för ${activity.name}"
                    >

                    <button
                        type="button"
                        class="quantity-plus"
                        aria-label="Öka antal">
                        +
                    </button>

                </div>


                <button
                    type="button"
                    class="book-button"
                    ${activity.availableSeats === 0 ? "disabled" : ""}>

                    ${activity.availableSeats === 0
                        ? "Fullbokad"
                        : "Boka →"}

                </button>

            </div>

        `;

        activityList.appendChild(card);

    });

}


function validateBooking(quantity, activity) {

  
    if (!activity) {

        return "Aktiviteten kunde inte hittas.";

    }

    if (
        !Number.isInteger(quantity) ||
        quantity <= 0
    ) {

        return "Ange ett giltigt antal personer (minst 1 heltal).";

    }


    if (quantity > activity.availableSeats) {

        return "Det finns inte tillräckligt med lediga platser.";

    }

    return null;

}



activityList.addEventListener("click", function(event) {

    const card = event.target.closest(".activity-card");

    if (!card) {
        return;
    }

    const quantityInput = card.querySelector(".quantity");

    const quantity = quantityInput.valueAsNumber;



    if (event.target.classList.contains("quantity-plus")) {

        quantityInput.value = Number(quantityInput.value || 0) + 1;

        quantityInput.focus();

        return;
    }



    if (event.target.classList.contains("quantity-minus")) {

        const currentQuantity = Number(quantityInput.value);

        if (currentQuantity > 1) {

            quantityInput.value = currentQuantity - 1;

        }

        quantityInput.focus();

        return;
    }


    if (event.target.classList.contains("book-button")) {

        const activityId = Number(card.dataset.id);

        const activity = activities.find(item => {

            return item.id === activityId;

        });


        const error = validateBooking(quantity, activity);


        if (error) {

            showFeedback(error, "error");

            return;

        }


        const newBooking = {

            bookingId: nextBookingId++,

            activityId: activityId,

            quantity: quantity

        };

        bookings.push(newBooking);


        activity.availableSeats -= quantity;


        showFeedback(
            `Du har bokat ${quantity} platser för ${activity.name}!`,
            "success"
        );



        updatePage();

    }

});




function renderBookings() {

   
    bookingList.innerHTML = "";


    
    if (bookings.length === 0) {

        bookingList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">▦</div>

                <h3>Här börjar en roligare kväll.</h3>

                <p>
                    Du har inga bokningar ännu.
                    Välj en aktivitet så dyker den upp här.
                </p>

            </div>

        `;

    }


    bookings.forEach(booking => {

        const activity = activities.find(item => {

            return item.id === booking.activityId;

        });

        if (!activity) {
            return;
        }

        const bookingElement = document.createElement("div");

        bookingElement.classList.add("booking-item");

        bookingElement.innerHTML = `

            <h3>${activity.name}</h3>

            <p>${booking.quantity} personer</p>

            <p>
                ${activity.price * booking.quantity} kr
            </p>

            <button
                type="button"
                class="cancel-button"
                data-cancel="${booking.bookingId}">

                Avboka

            </button>

        `;

        bookingList.appendChild(bookingElement);

    });


    
    bookingCount.textContent = bookings.length;


    
    const total = bookings.reduce((sum, booking) => {

        const activity = activities.find(item => {

            return item.id === booking.activityId;

        });

        return sum + (activity.price * booking.quantity);

    }, 0);


   
    totalPrice.textContent = `${total} kr`;

}




bookingList.addEventListener("click", function(event) {

    if (!event.target.classList.contains("cancel-button")) {

        return;

    }


  
    const bookingId = Number(event.target.dataset.cancel);


   
    const bookingIndex = bookings.findIndex(item => {

        return item.bookingId === bookingId;

    });


    if (bookingIndex === -1) {

        showFeedback(
            "Bokningen kunde inte hittas.",
            "error"
        );

        return;

    }


   
    const booking = bookings[bookingIndex];

    const activity = activities.find(item => {

        return item.id === booking.activityId;

    });


    if (!activity) {

        showFeedback(
            "Aktiviteten kunde inte hittas.",
            "error"
        );

        return;

    }


   
    activity.availableSeats += booking.quantity;


   
    bookings.splice(bookingIndex, 1);


    showFeedback(
        `Din bokning för ${activity.name} har avbokats.`,
        "success"
    );


   
    updatePage();

});




let feedbackTimer;

function showFeedback(message, type) {

    
    clearTimeout(feedbackTimer);

    feedback.textContent = message;

    feedback.className = `feedback show ${type}`;



    feedbackTimer = setTimeout(() => {

        feedback.className = "feedback";

    }, 4000);

}




categoryFilter.addEventListener("change", function() {

    renderActivities();

});




function updatePage() {

    renderActivities();

    renderBookings();

}




updatePage();
