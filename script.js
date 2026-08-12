// Main Application Script for SkyJet Airways
// Indian Domestic Flights Only

document.addEventListener('DOMContentLoaded', function() {
    console.log('SkyJet Airways - Indian Domestic Flights Application Initialized');
    
    // Initialize the application
    initApplication();
    
    // Setup all event listeners
    setupEventListeners();
    
    // Load initial data
    loadInitialData();
});

// Initialize the application
function initApplication() {
    // Set default dates for all date inputs
    setDefaultDates();
    
    // Initialize popular routes
    initPopularRoutes();
}

// Set default dates
function setDefaultDates() {
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);
    
    const todayStr = today.toISOString().split('T')[0];
    const nextWeekStr = nextWeek.toISOString().split('T')[0];
    
    // Set minimum date to today
    const minDate = todayStr;
    
    // Set date inputs
    const dateInputs = [
        'departure', 'return', 'checkin', 'checkout', 
        'pickup-date', 'dropoff-date', 'holiday-date'
    ];
    
    dateInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.min = minDate;
            element.value = id === 'departure' || id === 'checkin' || id === 'pickup-date' ? todayStr : nextWeekStr;
        }
    });
}

// Initialize popular routes buttons
function initPopularRoutes() {
    const popularRoutes = [
        { from: 'DEL', to: 'BOM', name: 'Delhi → Mumbai' },
        { from: 'BOM', to: 'BLR', name: 'Mumbai → Bangalore' },
        { from: 'DEL', to: 'BLR', name: 'Delhi → Bangalore' },
        { from: 'BLR', to: 'MAA', name: 'Bangalore → Chennai' },
        { from: 'DEL', to: 'GOI', name: 'Delhi → Goa' },
        { from: 'BOM', to: 'GOI', name: 'Mumbai → Goa' },
        { from: 'BLR', to: 'COK', name: 'Bangalore → Kochi' },
        { from: 'MAA', to: 'TRV', name: 'Chennai → Trivandrum' },
        { from: 'BLR', to: 'MAD', name: 'Bangalore → Madurai' },
        { from: 'HYD', to: 'COK', name: 'Hyderabad → Kochi' },
        { from: 'MAA', to: 'CJB', name: 'Chennai → Coimbatore' },
        { from: 'BLR', to: 'TRZ', name: 'Bangalore → Trichy' }
    ];
    
    const container = document.querySelector('.route-buttons');
    if (container) {
        container.innerHTML = '';
        popularRoutes.forEach(route => {
            const button = document.createElement('button');
            button.className = 'route-btn';
            button.textContent = route.name;
            button.dataset.from = route.from;
            button.dataset.to = route.to;
            button.addEventListener('click', function() {
                populatePopularRoute(route.from, route.to);
            });
            container.appendChild(button);
        });
    }
}

// Populate popular route in search form
function populatePopularRoute(from, to) {
    const fromSelect = document.getElementById('from');
    const toSelect = document.getElementById('to');
    
    if (fromSelect && toSelect) {
        fromSelect.value = from;
        toSelect.value = to;
        
        // Switch to flights tab
        const flightsTab = document.querySelector('.tab-btn[data-form="flights"]');
        if (flightsTab) flightsTab.click();
        
        // Show success message
        showAlert(`Route set to ${SkyJetAPI.getCityName(from)} → ${SkyJetAPI.getCityName(to)}`, 'success');
    }
}

// Setup all event listeners
function setupEventListeners() {
    setupNavigation();
    setupFormTabs();
    setupSearchButtons();
    setupUserActions();
    setupFooterLinks();
    setupRouteButtons();
}

// Navigation setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('nav a[data-tab]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tab = this.dataset.tab;
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show relevant section
            showSection(tab);
        });
    });
}

// Form tabs setup
function setupFormTabs() {
    const formTabs = document.querySelectorAll('.tab-btn[data-form]');
    const formContents = document.querySelectorAll('.form-content');
    
    formTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const formId = this.dataset.form;
            
            // Update active tab button
            formTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show relevant form
            formContents.forEach(content => content.classList.remove('active'));
            document.getElementById(`${formId}-form`).classList.add('active');
            
            // Update search button text
            updateSearchButtonText(formId);
        });
    });
}

// Update search button text
function updateSearchButtonText(formId) {
    const formNames = {
        'flights': 'Search Flights',
        'hotels': 'Search Hotels',
        'car-rental': 'Search Cars',
        'holidays': 'Search Holiday Packages'
    };
    
    const searchBtn = document.querySelector(`#${formId}-form .search-btn`);
    if (searchBtn && formNames[formId]) {
        searchBtn.innerHTML = `<i class="fas fa-search"></i> ${formNames[formId]}`;
    }
}

// Setup search buttons
function setupSearchButtons() {
    // Search Flights
    document.getElementById('searchFlights').addEventListener('click', searchFlights);
    
    // Search Hotels
    document.getElementById('searchHotels').addEventListener('click', searchHotels);
    
    // Search Cars
    document.getElementById('searchCars').addEventListener('click', searchCars);
    
    // Search Holidays
    document.getElementById('searchHolidays').addEventListener('click', searchHolidays);
}

// Setup user actions
function setupUserActions() {
    // Login
    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    
    // Manage Booking
    document.getElementById('manageBooking').addEventListener('click', handleManageBooking);
    
    // Flight Status
    document.getElementById('flightStatus').addEventListener('click', handleFlightStatus);
}

// Setup footer links
function setupFooterLinks() {
    document.querySelectorAll('.footer-col a[data-tab]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tab = this.dataset.tab;
            
            // Update active nav link
            const navLinks = document.querySelectorAll('nav a[data-tab]');
            navLinks.forEach(l => l.classList.remove('active'));
            const navLink = document.querySelector(`nav a[data-tab="${tab}"]`);
            if (navLink) navLink.classList.add('active');
            
            // Show relevant section
            showSection(tab);
        });
    });
}

// Setup route buttons
function setupRouteButtons() {
    // Popular routes are already set up in initPopularRoutes
}

// Load initial data
function loadInitialData() {
    // Load deals
    SkyJetAPI.getDeals().then(deals => {
        displayDeals(deals);
    }).catch(error => {
        console.error('Error loading deals:', error);
        showAlert('Unable to load deals. Please check your connection.', 'error');
    });
    
    // Load information
    SkyJetAPI.getInformation().then(information => {
        displayInformation(information);
    }).catch(error => {
        console.error('Error loading information:', error);
        showAlert('Unable to load travel information.', 'error');
    });
}

// Search Flights Function
async function searchFlights() {
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const departure = document.getElementById('departure').value;
    const returnDate = document.getElementById('return').value;
    const travelers = document.getElementById('travelers').value;
    const promoCode = document.getElementById('promo').value;
    
    // Validation
    if (!from || !to) {
        showAlert('Please select both departure and destination cities', 'error');
        return;
    }
    
    if (from === to) {
        showAlert('Departure and destination cannot be the same city', 'error');
        return;
    }
    
    // Check if dates are valid
    if (!departure) {
        showAlert('Please select a departure date', 'error');
        return;
    }
    
    // Show loading
    showLoading();
    showResults('flights');
    
    const fromCity = SkyJetAPI.getCityName(from);
    const toCity = SkyJetAPI.getCityName(to);
    updateResultsTitle(`Flights from ${fromCity} to ${toCity}`);
    
    try {
        // Search for flights
        const flights = await SkyJetAPI.searchFlights(from, to, departure);
        
        // Hide loading
        hideLoading();
        
        if (flights.length === 0) {
            // Show suggestions for other routes
            displayNoFlightsFound(from, to);
        } else {
            // Display flights
            displayFlights(flights);
            
            // Apply promo code if entered
            if (promoCode) {
                applyPromoCodeToFlights(promoCode, flights);
            }
        }
    } catch (error) {
        hideLoading();
        console.error('Flight search error:', error);
        showAlert('Error searching for flights. Please try again.', 'error');
        displayNoFlightsFound(from, to);
    }
}

// Search Hotels Function
async function searchHotels() {
    const destination = document.getElementById('hotel-destination').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = document.getElementById('guests').value;
    
    if (!destination) {
        showAlert('Please select a destination', 'error');
        return;
    }
    
    if (!checkin || !checkout) {
        showAlert('Please select check-in and check-out dates', 'error');
        return;
    }
    
    showLoading();
    showResults('hotels');
    updateResultsTitle(`Hotels in ${destination}`);
    
    try {
        const hotels = await SkyJetAPI.searchHotels(destination);
        hideLoading();
        displayHotels(hotels);
    } catch (error) {
        hideLoading();
        console.error('Hotel search error:', error);
        showAlert('Error searching for hotels. Please try again.', 'error');
    }
}

// Search Cars Function
async function searchCars() {
    const location = document.getElementById('pickup-location').value;
    const dropoff = document.getElementById('dropoff-location').value;
    const pickupDate = document.getElementById('pickup-date').value;
    const dropoffDate = document.getElementById('dropoff-date').value;
    const carType = document.getElementById('car-type').value;
    
    if (!location) {
        showAlert('Please select a pickup location', 'error');
        return;
    }
    
    showLoading();
    showResults('cars');
    updateResultsTitle(`Car Rentals in ${location}`);
    
    try {
        const cars = await SkyJetAPI.searchCars(carType);
        hideLoading();
        displayCars(cars);
    } catch (error) {
        hideLoading();
        console.error('Car search error:', error);
        showAlert('Error searching for cars. Please try again.', 'error');
    }
}

// Search Holidays Function
async function searchHolidays() {
    const destination = document.getElementById('holiday-destination').value;
    const date = document.getElementById('holiday-date').value;
    const duration = document.getElementById('duration').value;
    const travelers = document.getElementById('holiday-travelers').value;
    
    showLoading();
    showResults('holidays');
    updateResultsTitle(`${destination} Holiday Packages`);
    
    try {
        const holidays = await SkyJetAPI.searchHolidays(destination);
        hideLoading();
        displayHolidays(holidays);
    } catch (error) {
        hideLoading();
        console.error('Holiday search error:', error);
        showAlert('Error searching for holiday packages. Please try again.', 'error');
    }
}

// Handle Login
async function handleLogin(e) {
    e.preventDefault();
    
    const email = prompt('Enter your email address:');
    if (!email) return;
    
    const password = prompt('Enter your password:');
    if (!password) return;
    
    showLoading();
    
    try {
        const result = await SkyJetAPI.login(email, password);
        hideLoading();
        
        if (result.success) {
            showAlert(result.message || `Welcome back, ${result.user.name}!`, 'success');
            document.getElementById('loginBtn').innerHTML = `<i class="fas fa-user"></i> ${result.user.name}`;
            document.getElementById('loginBtn').classList.add('logged-in');
        } else {
            showAlert(result.message || 'Login failed. Please try again.', 'error');
        }
    } catch (error) {
        hideLoading();
        console.error('Login error:', error);
        showAlert('Login failed. Please try again.', 'error');
    }
}

// Handle Manage Booking
async function handleManageBooking(e) {
    e.preventDefault();
    
    const bookingRef = prompt('Enter your booking reference number:');
    if (!bookingRef) return;
    
    showLoading();
    
    try {
        const result = await SkyJetAPI.getBooking(bookingRef);
        hideLoading();
        
        if (result.success) {
            const booking = result.booking;
            let message = `Booking Reference: ${booking.reference}\n`;
            message += `Status: ${booking.status}\n`;
            message += `Passengers: ${booking.passengers}\n`;
            message += `Total Price: ₹${booking.totalPrice}\n`;
            
            if (booking.details?.flight) {
                const flight = booking.details.flight;
                message += `\nFlight Details:\n`;
                message += `${flight.airline} ${flight.flightNo}\n`;
                message += `${SkyJetAPI.getCityName(flight.from)} → ${SkyJetAPI.getCityName(flight.to)}\n`;
                message += `Departure: ${flight.departure}\n`;
                message += `Class: ${flight.class}`;
            }
            
            showAlert(message, 'info');
        } else {
            showAlert(result.message, 'error');
        }
    } catch (error) {
        hideLoading();
        console.error('Booking lookup error:', error);
        showAlert('Unable to retrieve booking details. Please try again.', 'error');
    }
}

// Handle Flight Status
async function handleFlightStatus(e) {
    e.preventDefault();
    
    const flightNo = prompt('Enter flight number (e.g., SJ701):');
    if (!flightNo) return;
    
    showLoading();
    
    try {
        const result = await SkyJetAPI.getFlightStatus(flightNo);
        hideLoading();
        
        if (result.success) {
            const flight = result.flight;
            let message = `Flight: ${flight.flightNo} (${flight.airline})\n`;
            message += `Route: ${SkyJetAPI.getCityName(flight.from)} → ${SkyJetAPI.getCityName(flight.to)}\n`;
            message += `Departure: ${flight.departure}\n`;
            message += `Arrival: ${flight.arrival}\n`;
            message += `Status: ${result.status}\n`;
            message += `Gate: ${result.gate}\n`;
            message += `Terminal: ${result.terminal}\n`;
            message += `Check-in Counter: ${result.checkinCounter}`;
            
            showAlert(message, 'info');
        } else {
            showAlert(result.message, 'error');
        }
    } catch (error) {
        hideLoading();
        console.error('Flight status error:', error);
        showAlert('Unable to retrieve flight status. Please try again.', 'error');
    }
}

// Apply promo code to flights
async function applyPromoCodeToFlights(promoCode, flights) {
    try {
        const result = await SkyJetAPI.applyPromoCode(promoCode, flights[0]?.price || 0);
        
        if (result.success) {
            showAlert(result.message, 'success');
            
            // Update flight prices with discount
            flights.forEach(flight => {
                const discount = result.discount;
                const originalPrice = flight.price;
                const discountAmount = (originalPrice * discount) / 100;
                flight.discountedPrice = originalPrice - discountAmount;
                flight.discount = discount;
            });
            
            // Re-display flights with discounted prices
            displayFlights(flights);
        } else {
            showAlert(result.message, 'error');
        }
    } catch (error) {
        console.error('Promo code error:', error);
        showAlert('Error applying promo code. Please try again.', 'error');
    }
}

// Show loading spinner
function showLoading() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.classList.add('active');
    }
}

// Hide loading spinner
function hideLoading() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.classList.remove('active');
    }
}

// Show results container
function showResults(type) {
    // Hide all results
    document.querySelectorAll('.results-container').forEach(container => {
        container.classList.remove('active');
    });
    
    // Show selected results
    const resultsContainer = document.getElementById(`${type}-results`);
    if (resultsContainer) {
        resultsContainer.classList.add('active');
    }
    
    // Scroll to results
    document.querySelector('.results').scrollIntoView({ behavior: 'smooth' });
}

// Update results title
function updateResultsTitle(title) {
    const titleElement = document.getElementById('results-title');
    if (titleElement) {
        titleElement.textContent = title;
    }
}

// Show section based on tab
function showSection(section) {
    // Show all sections first
    document.querySelectorAll('section').forEach(sec => {
        sec.style.display = 'block';
    });
    
    // Scroll to section
    if (section === 'home' || section === 'flights') {
        document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'deals') {
        document.getElementById('deals-section').scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'information') {
        document.getElementById('information-section').scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'support') {
        document.getElementById('support-section').scrollIntoView({ behavior: 'smooth' });
    } else {
        // For other sections, show booking form and scroll to it
        document.querySelector('.booking-form').scrollIntoView({ behavior: 'smooth' });
        
        // Switch to relevant form tab
        const tabBtn = document.querySelector(`.tab-btn[data-form="${section}"]`);
        if (tabBtn) {
            tabBtn.click();
        }
    }
}

// Display flights
function displayFlights(flights) {
    const container = document.getElementById('flights-results');
    
    if (!flights || flights.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-plane-slash"></i>
                <h3>No flights found for this route</h3>
                <p>Try searching for different dates or check our popular routes below</p>
                <button class="route-btn" onclick="showSection('home')" style="margin-top: 20px;">
                    <i class="fas fa-search"></i> Try Another Search
                </button>
            </div>
        `;
        return;
    }
    
    let html = '';
    
    flights.forEach(flight => {
        const fromCity = SkyJetAPI.getCityName(flight.from);
        const toCity = SkyJetAPI.getCityName(flight.to);
        const hasDiscount = flight.discountedPrice !== undefined;
        const displayPrice = hasDiscount ? flight.discountedPrice : flight.price;
        
        html += `
            <div class="result-card">
                <div class="flight-info">
                    <div class="airline-logo">
                        <i class="fas fa-plane"></i>
                    </div>
                    <div class="flight-details">
                        <div class="flight-route">
                            <div class="flight-city">
                                ${fromCity} (${flight.from})
                            </div>
                            <div class="flight-time">${flight.departure}</div>
                            <div class="flight-duration">
                                <i class="fas fa-clock"></i> ${flight.duration}
                            </div>
                            <div class="flight-time">${flight.arrival}</div>
                            <div class="flight-city">
                                ${toCity} (${flight.to})
                            </div>
                        </div>
                        <div class="flight-stops">
                            ${flight.stops} • ${flight.airline} ${flight.flightNo} • ${flight.class}
                        </div>
                    </div>
                </div>
                <div class="flight-price">
                    <div class="price">
                        ₹${displayPrice.toLocaleString()}
                        ${hasDiscount ? `
                            <div style="font-size: 0.9rem; color: var(--accent); font-weight: 600;">
                                Save ${flight.discount}%!
                            </div>
                            <div style="font-size: 0.8rem; color: var(--gray); text-decoration: line-through;">
                                ₹${flight.price.toLocaleString()}
                            </div>
                        ` : ''}
                    </div>
                    <div style="font-size: 0.9rem; color: var(--gray); margin-bottom: 10px;">
                        ${flight.seats} seats left
                    </div>
                    <button class="book-btn" onclick="bookFlight(${flight.id})">
                        <i class="fas fa-ticket-alt"></i> Book Now
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Display "no flights found" with suggestions
function displayNoFlightsFound(from, to) {
    const container = document.getElementById('flights-results');
    const fromCity = SkyJetAPI.getCityName(from);
    const toCity = SkyJetAPI.getCityName(to);
    
    const suggestions = SkyJetAPI.getPopularRoutes()
        .filter(route => route.from === from || route.to === to)
        .slice(0, 3);
    
    let suggestionsHtml = '';
    if (suggestions.length > 0) {
        suggestionsHtml = `
            <div style="margin-top: 30px;">
                <h4>Try these popular routes from ${fromCity}:</h4>
                <div class="route-buttons" style="margin-top: 15px;">
                    ${suggestions.map(route => `
                        <button class="route-btn" onclick="populatePopularRoute('${route.from}', '${route.to}')">
                            ${SkyJetAPI.getCityName(route.from)} → ${SkyJetAPI.getCityName(route.to)}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    container.innerHTML = `
        <div class="no-results">
            <i class="fas fa-plane-slash"></i>
            <h3>No direct flights found from ${fromCity} to ${toCity}</h3>
            <p>Here are some suggestions:</p>
            <div style="margin: 20px 0; text-align: left;">
                <p><i class="fas fa-lightbulb"></i> Try searching for different dates</p>
                <p><i class="fas fa-lightbulb"></i> Check flights to nearby cities</p>
                <p><i class="fas fa-lightbulb"></i> Try one-stop flights instead of direct</p>
            </div>
            ${suggestionsHtml}
            <button class="route-btn" onclick="showSection('home')" style="margin-top: 20px;">
                <i class="fas fa-search"></i> Try Another Search
            </button>
        </div>
    `;
}

// Display hotels
function displayHotels(hotels) {
    const container = document.getElementById('hotels-results');
    
    if (!hotels || hotels.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-hotel"></i>
                <h3>No hotels found</h3>
                <p>Try changing your search criteria</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    hotels.forEach(hotel => {
        const amenities = hotel.amenities.map(a => 
            `<span style="background: #e9ecef; padding: 5px 10px; border-radius: 20px; font-size: 0.9rem; margin: 2px;">${a}</span>`
        ).join('');
        
        // Generate star rating
        const fullStars = Math.floor(hotel.rating);
        const hasHalfStar = hotel.rating % 1 >= 0.5;
        let stars = '';
        for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star" style="color: var(--secondary);"></i>';
        if (hasHalfStar) stars += '<i class="fas fa-star-half-alt" style="color: var(--secondary);"></i>';
        
        html += `
            <div class="result-card">
                <div class="flight-info">
                    <div class="airline-logo">
                        <i class="fas fa-hotel"></i>
                    </div>
                    <div class="flight-details">
                        <h3 style="color: var(--primary); margin-bottom: 10px;">${hotel.name}</h3>
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                            <i class="fas fa-map-marker-alt" style="color: var(--accent);"></i>
                            <span>${hotel.location}</span>
                            <div style="display: flex; align-items: center; gap: 5px;">
                                ${stars}
                                <span>${hotel.rating}/5</span>
                            </div>
                        </div>
                        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px;">
                            ${amenities}
                        </div>
                    </div>
                </div>
                <div class="flight-price">
                    <div class="price">₹${hotel.price.toLocaleString()}</div>
                    <div style="font-size: 0.9rem; color: var(--gray); margin-bottom: 10px;">
                        per night
                    </div>
                    <button class="book-btn" onclick="bookHotel(${hotel.id})">
                        <i class="fas fa-bed"></i> Book Hotel
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Display cars
function displayCars(cars) {
    const container = document.getElementById('cars-results');
    
    if (!cars || cars.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-car"></i>
                <h3>No cars found</h3>
                <p>Try changing your search criteria</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    cars.forEach(car => {
        const features = car.features.map(f => 
            `<li><i class="fas fa-check" style="color: var(--success);"></i> ${f}</li>`
        ).join('');
        
        html += `
            <div class="result-card">
                <div class="flight-info">
                    <div class="airline-logo">
                        <i class="fas fa-car"></i>
                    </div>
                    <div class="flight-details">
                        <h3 style="color: var(--primary); margin-bottom: 5px;">${car.model}</h3>
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                            <span style="background: #e9ecef; padding: 5px 15px; border-radius: 20px; font-weight: 600;">${car.type}</span>
                            <span>by ${car.provider}</span>
                        </div>
                        <ul style="list-style: none; padding-left: 0;">
                            ${features}
                        </ul>
                    </div>
                </div>
                <div class="flight-price">
                    <div class="price">₹${car.price.toLocaleString()}</div>
                    <div style="font-size: 0.9rem; color: var(--gray); margin-bottom: 10px;">
                        per day
                    </div>
                    <button class="book-btn" onclick="bookCar(${car.id})">
                        <i class="fas fa-car"></i> Rent Now
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Display holidays
function displayHolidays(holidays) {
    const container = document.getElementById('holidays-results');
    
    if (!holidays || holidays.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-umbrella-beach"></i>
                <h3>No holiday packages found</h3>
                <p>Try changing your search criteria</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    holidays.forEach(holiday => {
        const includes = holiday.includes.map(i => 
            `<li><i class="fas fa-check" style="color: var(--success);"></i> ${i}</li>`
        ).join('');
        
        const highlights = holiday.highlights.map(h => 
            `<span style="background: #e9ecef; padding: 5px 10px; border-radius: 20px; font-size: 0.9rem; margin: 2px;">${h}</span>`
        ).join('');
        
        html += `
            <div class="result-card">
                <div class="flight-info">
                    <div class="airline-logo">
                        <i class="fas fa-umbrella-beach"></i>
                    </div>
                    <div class="flight-details">
                        <h3 style="color: var(--primary); margin-bottom: 5px;">${holiday.destination} Holiday Package</h3>
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                            <i class="fas fa-clock" style="color: var(--accent);"></i>
                            <span>${holiday.duration}</span>
                        </div>
                        <div style="margin-bottom: 15px;">
                            <strong>Package Includes:</strong>
                            <ul style="list-style: none; margin-top: 10px; padding-left: 0;">
                                ${includes}
                            </ul>
                        </div>
                        <div>
                            <strong>Highlights:</strong>
                            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px;">
                                ${highlights}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flight-price">
                    <div class="price">₹${holiday.price.toLocaleString()}</div>
                    <div style="font-size: 0.9rem; color: var(--gray); margin-bottom: 10px;">
                        per person
                    </div>
                    <button class="book-btn" onclick="bookHoliday(${holiday.id})">
                        <i class="fas fa-suitcase"></i> Book Package
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Display deals
function displayDeals(deals) {
    const container = document.getElementById('deals-grid');
    
    if (!deals || deals.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-tag"></i>
                <h3>No deals available</h3>
                <p>Check back later for special offers</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    deals.forEach(deal => {
        const icon = deal.type === 'flights' ? 'fa-plane' : 
                     deal.type === 'hotels' ? 'fa-hotel' : 'fa-tag';
        
        html += `
            <div class="service-item">
                <h4><i class="fas ${icon}" style="color: var(--accent);"></i> ${deal.title}</h4>
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary); margin: 10px 0;">
                    ${deal.discount}
                </div>
                <p>${deal.description}</p>
                <div style="margin-top: 15px;">
                    <div style="font-size: 0.9rem; color: var(--gray);">
                        Valid until: ${deal.validUntil}
                    </div>
                    <div style="margin-top: 10px; padding: 8px; background: #f8f9fa; border-radius: 5px; font-family: monospace; font-size: 0.9rem;">
                        Use code: <strong>${deal.code}</strong>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Display information
function displayInformation(information) {
    const container = document.getElementById('information-grid');
    
    if (!information || information.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-info-circle"></i>
                <h3>No information available</h3>
                <p>Check back later for travel information</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    information.forEach(item => {
        const iconColors = {
            'Baggage': '#003580',
            'Check-in': '#feba02',
            'Documents': '#e21a1a',
            'Health': '#28a745',
            'Special Assistance': '#6f42c1',
            'Infants': '#fd7e14',
            'Cancellation': '#dc3545',
            'Loyalty': '#17a2b8'
        };
        
        const iconColor = iconColors[item.category] || '#003580';
        
        html += `
            <div class="service-item">
                <h4>
                    <i class="fas fa-info-circle" style="color: ${iconColor};"></i> 
                    ${item.title}
                </h4>
                <div style="margin: 5px 0 10px;">
                    <span style="background: ${iconColor}15; color: ${iconColor}; padding: 3px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: 600;">
                        ${item.category}
                    </span>
                </div>
                <p>${item.details}</p>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Show alert message
function showAlert(message, type = 'info') {
    // Remove existing alerts
    document.querySelectorAll('.alert').forEach(alert => alert.remove());
    
    // Create alert element
    const alertEl = document.createElement('div');
    alertEl.className = `alert alert-${type}`;
    alertEl.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 12px;">
            <div style="flex: 1;">
                <strong>${type === 'error' ? 'Error!' : type === 'success' ? 'Success!' : 'Info!'}</strong>
                <div style="margin-top: 5px; font-size: 0.95rem;">${message}</div>
            </div>
            <button class="alert-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    document.body.appendChild(alertEl);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertEl.parentElement) {
            alertEl.parentElement.removeChild(alertEl);
        }
    }, 5000);
}

// Global booking functions (for onclick handlers)
window.bookFlight = async function(id) {
    try {
        const flight = await SkyJetAPI.getFlight(id);
        if (flight) {
            const fromCity = SkyJetAPI.getCityName(flight.from);
            const toCity = SkyJetAPI.getCityName(flight.to);
            const message = `Booking ${flight.airline} ${flight.flightNo}\n\n` +
                          `Route: ${fromCity} → ${toCity}\n` +
                          `Date: ${flight.date}\n` +
                          `Time: ${flight.departure} - ${flight.arrival}\n` +
                          `Class: ${flight.class}\n` +
                          `Price: ₹${flight.price.toLocaleString()}\n\n` +
                          `Proceeding to payment...\n\n` +
                          `(In a real application, this would redirect to payment page)`;
            
            showAlert(message, 'info');
        }
    } catch (error) {
        console.error('Booking error:', error);
        showAlert('Error booking flight. Please try again.', 'error');
    }
};

window.bookHotel = async function(id) {
    try {
        const hotel = await SkyJetAPI.getHotel(id);
        if (hotel) {
            const message = `Booking ${hotel.name}, ${hotel.location}\n\n` +
                          `Rating: ${hotel.rating}/5\n` +
                          `Price: ₹${hotel.price.toLocaleString()} per night\n\n` +
                          `Proceeding to booking...\n\n` +
                          `(In a real application, this would redirect to booking page)`;
            
            showAlert(message, 'info');
        }
    } catch (error) {
        console.error('Hotel booking error:', error);
        showAlert('Error booking hotel. Please try again.', 'error');
    }
};

window.bookCar = async function(id) {
    try {
        const car = await SkyJetAPI.getCar(id);
        if (car) {
            const message = `Renting ${car.model} (${car.type})\n\n` +
                          `Provider: ${car.provider}\n` +
                          `Price: ₹${car.price.toLocaleString()} per day\n` +
                          `Features: ${car.features.join(', ')}\n\n` +
                          `Proceeding to booking...\n\n` +
                          `(In a real application, this would redirect to booking page)`;
            
            showAlert(message, 'info');
        }
    } catch (error) {
        console.error('Car booking error:', error);
        showAlert('Error renting car. Please try again.', 'error');
    }
};

window.bookHoliday = async function(id) {
    try {
        const holiday = await SkyJetAPI.getHoliday(id);
        if (holiday) {
            const message = `Booking ${holiday.destination} Holiday Package\n\n` +
                          `Duration: ${holiday.duration}\n` +
                          `Price: ₹${holiday.price.toLocaleString()} per person\n` +
                          `Includes: ${holiday.includes.join(', ')}\n\n` +
                          `Proceeding to booking...\n\n` +
                          `(In a real application, this would redirect to booking page)`;
            
            showAlert(message, 'info');
        }
    } catch (error) {
        console.error('Holiday booking error:', error);
        showAlert('Error booking holiday package. Please try again.', 'error');
    }
};

// Make functions available globally
window.populatePopularRoute = populatePopularRoute;
window.showSection = showSection;
window.showAlert = showAlert;