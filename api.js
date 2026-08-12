// SkyJet Airways Mock Backend API
// Indian Cities Only - Comprehensive Database

// Indian Cities Database with Airport Codes
const INDIAN_CITIES = {
    'DEL': { name: 'Delhi', airport: 'Indira Gandhi International Airport', region: 'North' },
    'BOM': { name: 'Mumbai', airport: 'Chhatrapati Shivaji Maharaj International Airport', region: 'West' },
    'BLR': { name: 'Bengaluru', airport: 'Kempegowda International Airport', region: 'South' },
    'MAA': { name: 'Chennai', airport: 'Chennai International Airport', region: 'South' },
    'HYD': { name: 'Hyderabad', airport: 'Rajiv Gandhi International Airport', region: 'South' },
    'CCU': { name: 'Kolkata', airport: 'Netaji Subhas Chandra Bose International Airport', region: 'East' },
    'GOI': { name: 'Goa', airport: 'Dabolim Airport', region: 'West' },
    'COK': { name: 'Kochi', airport: 'Cochin International Airport', region: 'South' },
    'TRV': { name: 'Thiruvananthapuram', airport: 'Trivandrum International Airport', region: 'South' },
    'CJB': { name: 'Coimbatore', airport: 'Coimbatore International Airport', region: 'South' },
    'TRZ': { name: 'Tiruchirappalli', airport: 'Tiruchirappalli International Airport', region: 'South' },
    'MAD': { name: 'Madurai', airport: 'Madurai Airport', region: 'South' },
    'IXM': { name: 'Madurai', airport: 'Madurai Airport', region: 'South' },
    'IXB': { name: 'Bagdogra', airport: 'Bagdogra Airport', region: 'East' },
    'GAU': { name: 'Guwahati', airport: 'Lokpriya Gopinath Bordoloi International Airport', region: 'North-East' },
    'PNQ': { name: 'Pune', airport: 'Pune Airport', region: 'West' },
    'AMD': { name: 'Ahmedabad', airport: 'Sardar Vallabhbhai Patel International Airport', region: 'West' },
    'LKO': { name: 'Lucknow', airport: 'Chaudhary Charan Singh Airport', region: 'North' },
    'VNS': { name: 'Varanasi', airport: 'Lal Bahadur Shastri Airport', region: 'North' },
    'PAT': { name: 'Patna', airport: 'Jay Prakash Narayan Airport', region: 'East' },
    'BBI': { name: 'Bhubaneswar', airport: 'Biju Patnaik International Airport', region: 'East' },
    'RPR': { name: 'Raipur', airport: 'Swami Vivekananda Airport', region: 'Central' },
    'NAG': { name: 'Nagpur', airport: 'Dr. Babasaheb Ambedkar International Airport', region: 'Central' },
    'IXC': { name: 'Chandigarh', airport: 'Chandigarh Airport', region: 'North' },
    'JAI': { name: 'Jaipur', airport: 'Jaipur International Airport', region: 'North' },
    'UDR': { name: 'Udaipur', airport: 'Maharana Pratap Airport', region: 'North' },
    'DED': { name: 'Dehradun', airport: 'Dehradun Airport', region: 'North' },
    'SHL': { name: 'Shillong', airport: 'Shillong Airport', region: 'North-East' },
    'AGR': { name: 'Agra', airport: 'Agra Airport', region: 'North' },
    'VGA': { name: 'Vijayawada', airport: 'Vijayawada Airport', region: 'South' },
    'TIR': { name: 'Tirupati', airport: 'Tirupati Airport', region: 'South' },
    'SXR': { name: 'Srinagar', airport: 'Sheikh ul-Alam International Airport', region: 'North' },
    'IXJ': { name: 'Jammu', airport: 'Jammu Airport', region: 'North' },
    'IXL': { name: 'Leh', airport: 'Kushok Bakula Rimpochee Airport', region: 'North' },
    'IXZ': { name: 'Port Blair', airport: 'Veer Savarkar International Airport', region: 'Andaman' }
};

// Generate flight numbers for different airlines
const AIRLINES = [
    { code: 'SJ', name: 'SkyJet Airways' },
    { code: 'AI', name: 'Air India' },
    { code: '6E', name: 'IndiGo' },
    { code: 'SG', name: 'SpiceJet' },
    { code: 'UK', name: 'Vistara' },
    { code: 'G8', name: 'Go First' }
];

// Mock Database
const mockDatabase = {
    // Flight Data - Indian Domestic Flights Only
    flights: (function() {
        const flights = [];
        const cityCodes = Object.keys(INDIAN_CITIES);
        let flightId = 1;
        
        // Generate flights for popular routes
        const popularRoutes = [
            ['DEL', 'BOM'], ['BOM', 'DEL'],
            ['DEL', 'BLR'], ['BLR', 'DEL'],
            ['BOM', 'BLR'], ['BLR', 'BOM'],
            ['DEL', 'MAA'], ['MAA', 'DEL'],
            ['BOM', 'MAA'], ['MAA', 'BOM'],
            ['BLR', 'MAA'], ['MAA', 'BLR'],
            ['DEL', 'HYD'], ['HYD', 'DEL'],
            ['BOM', 'HYD'], ['HYD', 'BOM'],
            ['DEL', 'CCU'], ['CCU', 'DEL'],
            ['DEL', 'GOI'], ['GOI', 'DEL'],
            ['BOM', 'GOI'], ['GOI', 'BOM'],
            ['BLR', 'COK'], ['COK', 'BLR'],
            ['MAA', 'TRV'], ['TRV', 'MAA'],
            ['DEL', 'COK'], ['COK', 'DEL'],
            ['BLR', 'TRV'], ['TRV', 'BLR']
        ];
        
        // Add South Indian routes
        const southIndianRoutes = [
            ['BLR', 'MAD'], ['MAD', 'BLR'],
            ['MAA', 'CJB'], ['CJB', 'MAA'],
            ['BLR', 'CJB'], ['CJB', 'BLR'],
            ['MAA', 'TRZ'], ['TRZ', 'MAA'],
            ['HYD', 'COK'], ['COK', 'HYD'],
            ['BLR', 'TRZ'], ['TRZ', 'BLR'],
            ['MAA', 'COK'], ['COK', 'MAA']
        ];
        
        // Combine all routes
        const allRoutes = [...popularRoutes, ...southIndianRoutes];
        
        // Generate flights for next 30 days
        for (let i = 0; i < 30; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            const dateStr = date.toISOString().split('T')[0];
            
            // Generate 2-4 flights per route per day
            allRoutes.forEach(([from, to]) => {
                // Generate morning flight (6 AM - 10 AM)
                const morningHour = 6 + Math.floor(Math.random() * 4);
                const morningMinute = Math.floor(Math.random() * 6) * 10;
                
                // Generate afternoon flight (1 PM - 5 PM)
                const afternoonHour = 13 + Math.floor(Math.random() * 4);
                const afternoonMinute = Math.floor(Math.random() * 6) * 10;
                
                // Generate evening flight (7 PM - 10 PM)
                const eveningHour = 19 + Math.floor(Math.random() * 4);
                const eveningMinute = Math.floor(Math.random() * 6) * 10;
                
                const flightTimes = [
                    { hour: morningHour, minute: morningMinute },
                    { hour: afternoonHour, minute: afternoonMinute },
                    { hour: eveningHour, minute: eveningMinute }
                ];
                
                // Create 1-3 flights per day for this route
                const numFlights = 1 + Math.floor(Math.random() * 3);
                
                for (let j = 0; j < numFlights; j++) {
                    const airline = AIRLINES[Math.floor(Math.random() * AIRLINES.length)];
                    const flightNo = `${airline.code}${Math.floor(Math.random() * 900) + 100}`;
                    const time = flightTimes[j] || flightTimes[0];
                    
                    // Calculate arrival time (1-3 hours later)
                    const durationHours = 1 + Math.floor(Math.random() * 3);
                    const durationMinutes = Math.floor(Math.random() * 60);
                    const arrivalHour = (time.hour + durationHours) % 24;
                    const arrivalMinute = (time.minute + durationMinutes) % 60;
                    
                    // Calculate price based on distance and class
                    const basePrice = 2000 + Math.floor(Math.random() * 10000);
                    const businessPrice = basePrice * 2.5;
                    
                    // Available seats
                    const economySeats = 30 + Math.floor(Math.random() * 100);
                    const businessSeats = 8 + Math.floor(Math.random() * 20);
                    
                    // Add economy flight
                    flights.push({
                        id: flightId++,
                        airline: airline.name,
                        flightNo: flightNo,
                        from: from,
                        to: to,
                        departure: `${time.hour.toString().padStart(2, '0')}:${time.minute.toString().padStart(2, '0')}`,
                        arrival: `${arrivalHour.toString().padStart(2, '0')}:${arrivalMinute.toString().padStart(2, '0')}`,
                        duration: `${durationHours}h ${durationMinutes}m`,
                        stops: Math.random() > 0.8 ? '1 Stop' : 'Non-stop',
                        price: basePrice,
                        class: 'Economy',
                        seats: economySeats,
                        date: dateStr
                    });
                    
                    // Add business class flight (if available)
                    if (Math.random() > 0.3) {
                        flights.push({
                            id: flightId++,
                            airline: airline.name,
                            flightNo: flightNo + 'B',
                            from: from,
                            to: to,
                            departure: `${time.hour.toString().padStart(2, '0')}:${time.minute.toString().padStart(2, '0')}`,
                            arrival: `${arrivalHour.toString().padStart(2, '0')}:${arrivalMinute.toString().padStart(2, '0')}`,
                            duration: `${durationHours}h ${durationMinutes}m`,
                            stops: 'Non-stop',
                            price: businessPrice,
                            class: 'Business',
                            seats: businessSeats,
                            date: dateStr
                        });
                    }
                }
            });
        }
        
        return flights;
    })(),
    
    // Hotel Data - Indian Hotels Only
    hotels: [
        {
            id: 1,
            name: "Taj Mahal Palace",
            location: "Mumbai",
            rating: 4.8,
            price: 15999,
            amenities: ["Free WiFi", "Pool", "Spa", "Breakfast Included", "Sea View"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 2,
            name: "The Leela Palace",
            location: "Bangalore",
            rating: 4.7,
            price: 12999,
            amenities: ["Free WiFi", "Gym", "Restaurant", "Spa", "Garden"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 3,
            name: "ITC Grand Chola",
            location: "Chennai",
            rating: 4.6,
            price: 11999,
            amenities: ["Free WiFi", "Pool", "Spa", "Multiple Restaurants", "Business Center"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 4,
            name: "Taj Falaknuma Palace",
            location: "Hyderabad",
            rating: 4.9,
            price: 24999,
            amenities: ["Free WiFi", "Palace Tour", "Spa", "Fine Dining", "Historic"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 5,
            name: "The Oberoi Grand",
            location: "Kolkata",
            rating: 4.5,
            price: 9999,
            amenities: ["Free WiFi", "Pool", "Spa", "Central Location", "Heritage"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 6,
            name: "Taj Fort Aguada Resort",
            location: "Goa",
            rating: 4.7,
            price: 13999,
            amenities: ["Beach Access", "Pool", "Spa", "Water Sports", "Beach View"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 7,
            name: "Brunton Boatyard",
            location: "Kochi",
            rating: 4.4,
            price: 8999,
            amenities: ["Sea View", "Pool", "Spa", "Cultural Shows", "Heritage"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 8,
            name: "The Tamara Coorg",
            location: "Coorg",
            rating: 4.6,
            price: 10999,
            amenities: ["Mountain View", "Pool", "Spa", "Coffee Plantation", "Trekking"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 9,
            name: "Windflower Prakruthi",
            location: "Trivandrum",
            rating: 4.3,
            price: 7999,
            amenities: ["Free WiFi", "Pool", "Spa", "Ayurveda Center", "Garden"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 10,
            name: "The Raintree Hotel",
            location: "Coimbatore",
            rating: 4.2,
            price: 6999,
            amenities: ["Free WiFi", "Gym", "Restaurant", "Business Center", "City View"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 11,
            name: "Sangam Hotel",
            location: "Tiruchirappalli",
            rating: 4.1,
            price: 5999,
            amenities: ["Free WiFi", "Pool", "Restaurant", "Conference Hall", "City Center"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        },
        {
            id: 12,
            name: "Heritage Madurai Resort",
            location: "Madurai",
            rating: 4.0,
            price: 5499,
            amenities: ["Free WiFi", "Pool", "Temple View", "Restaurant", "Garden"],
            checkin: "2023-12-15",
            checkout: "2023-12-22"
        }
    ],
    
    // Car Rental Data
    cars: [
        {
            id: 1,
            type: "Economy",
            model: "Maruti Suzuki Swift",
            provider: "SkyJet Rentals",
            price: 1999,
            features: ["AC", "5 Seats", "Manual", "Fuel Efficient", "Bluetooth"],
            pickup: "2023-12-15",
            dropoff: "2023-12-22"
        },
        {
            id: 2,
            type: "SUV",
            model: "Toyota Fortuner",
            provider: "SkyJet Rentals",
            price: 4999,
            features: ["AC", "7 Seats", "4x4", "GPS", "Unlimited Mileage", "Bluetooth"],
            pickup: "2023-12-15",
            dropoff: "2023-12-22"
        },
        {
            id: 3,
            type: "Luxury",
            model: "Mercedes-Benz E-Class",
            provider: "Premium Rentals",
            price: 8999,
            features: ["Leather Seats", "Premium Sound", "GPS", "Chauffeur Option", "Panoramic Roof"],
            pickup: "2023-12-15",
            dropoff: "2023-12-22"
        },
        {
            id: 4,
            type: "Compact",
            model: "Hyundai i20",
            provider: "SkyJet Rentals",
            price: 1699,
            features: ["AC", "5 Seats", "Manual", "Fuel Efficient", "Touchscreen"],
            pickup: "2023-12-15",
            dropoff: "2023-12-22"
        },
        {
            id: 5,
            type: "Minivan",
            model: "Toyota Innova Crysta",
            provider: "Family Rentals",
            price: 3499,
            features: ["AC", "7 Seats", "Automatic", "Spacious", "Entertainment System"],
            pickup: "2023-12-15",
            dropoff: "2023-12-22"
        }
    ],
    
    // Holiday Packages Data - Indian Destinations Only
    holidays: [
        {
            id: 1,
            destination: "Goa",
            duration: "4 Nights / 5 Days",
            price: 29999,
            includes: ["Flights", "4-Star Hotel", "Meals", "Sightseeing", "Transfers", "Beach Activities"],
            highlights: ["Beach Stay", "Water Sports", "Portuguese Heritage", "Nightlife", "Seafood"],
            date: "2023-12-15"
        },
        {
            id: 2,
            destination: "Kerala",
            duration: "5 Nights / 6 Days",
            price: 34999,
            includes: ["Flights", "Houseboat Stay", "Meals", "Backwater Cruise", "Ayurveda", "Transfers"],
            highlights: ["Backwaters", "Hill Stations", "Ayurvedic Spa", "Kathakali Show", "Tea Gardens"],
            date: "2023-12-15"
        },
        {
            id: 3,
            destination: "Rajasthan",
            duration: "6 Nights / 7 Days",
            price: 39999,
            includes: ["Flights", "Heritage Hotel", "Meals", "City Tours", "Camel Safari", "Transfers"],
            highlights: ["Desert Safari", "Palace Stay", "Folk Music", "Fort Visits", "Shopping"],
            date: "2023-12-15"
        },
        {
            id: 4,
            destination: "Kashmir",
            duration: "5 Nights / 6 Days",
            price: 37999,
            includes: ["Flights", "Houseboat Stay", "Meals", "Sightseeing", "Shikara Ride", "Transfers"],
            highlights: ["Dal Lake", "Gulmarg", "Pahalgam", "Shikara Ride", "Mughal Gardens"],
            date: "2023-12-15"
        },
        {
            id: 5,
            destination: "Andaman Islands",
            duration: "5 Nights / 6 Days",
            price: 42999,
            includes: ["Flights", "Beach Resort", "Meals", "Island Hopping", "Snorkeling", "Transfers"],
            highlights: ["Cellular Jail", "Scuba Diving", "Radhanagar Beach", "Island Cruise", "Sunset Views"],
            date: "2023-12-15"
        },
        {
            id: 6,
            destination: "Tamil Nadu Temple Tour",
            duration: "5 Nights / 6 Days",
            price: 24999,
            includes: ["Flights", "Hotel", "Meals", "Temple Visits", "Guide", "Transfers"],
            highlights: ["Meenakshi Temple", "Brihadeeswarar Temple", "Marina Beach", "Hill Stations", "Cultural Shows"],
            date: "2023-12-15"
        },
        {
            id: 7,
            destination: "South India Heritage",
            duration: "6 Nights / 7 Days",
            price: 31999,
            includes: ["Flights", "Hotels", "Meals", "Heritage Tours", "Guide", "Transfers"],
            highlights: ["Mysore Palace", "Hampi Ruins", "Chennai Heritage", "Kerala Backwaters", "Local Cuisine"],
            date: "2023-12-15"
        },
        {
            id: 8,
            destination: "Himachal Pradesh",
            duration: "5 Nights / 6 Days",
            price: 27999,
            includes: ["Flights", "Hotel", "Meals", "Mountain Tours", "Adventure Activities", "Transfers"],
            highlights: ["Shimla", "Manali", "Rohtang Pass", "Toy Train", "Snow Activities"],
            date: "2023-12-15"
        }
    ],
    
    // Deals Data
    deals: [
        {
            id: 1,
            title: "Early Bird Offer",
            discount: "25% OFF",
            description: "Book domestic flights 30 days in advance and save big",
            validUntil: "2024-03-31",
            code: "EARLY25",
            type: "flights"
        },
        {
            id: 2,
            title: "Weekend Getaway",
            discount: "30% OFF",
            description: "Special discounts on weekend flights to South Indian destinations",
            validUntil: "2024-02-28",
            code: "WEEKEND30",
            type: "flights"
        },
        {
            id: 3,
            title: "Family Package",
            discount: "1 Child Free",
            description: "One child flies free with two paying adults on domestic flights",
            validUntil: "2023-12-31",
            code: "FAMILYFREE",
            type: "flights"
        },
        {
            id: 4,
            title: "Hotel & Flight Combo",
            discount: "20% OFF",
            description: "Book flight + hotel together and get instant discount",
            validUntil: "2024-01-31",
            code: "COMBO20",
            type: "hotels"
        },
        {
            id: 5,
            title: "South India Special",
            discount: "15% OFF",
            description: "Exclusive discount on flights to South Indian cities",
            validUntil: "2024-03-15",
            code: "SOUTH15",
            type: "flights"
        },
        {
            id: 6,
            title: "Business Class Upgrade",
            discount: "40% OFF",
            description: "Get 40% off on business class upgrade on metro routes",
            validUntil: "2024-01-31",
            code: "BUSINESS40",
            type: "flights"
        }
    ],
    
    // Information Data
    information: [
        {
            id: 1,
            category: "Baggage",
            title: "Baggage Allowance",
            details: "Economy: 15kg check-in + 7kg cabin, Business: 30kg check-in + 14kg cabin. Additional baggage charges: ₹500/kg for domestic flights."
        },
        {
            id: 2,
            category: "Check-in",
            title: "Online Check-in",
            details: "Available 48 hours to 2 hours before departure. Mobile boarding pass supported. Airport check-in counters open 2 hours before departure."
        },
        {
            id: 3,
            category: "Documents",
            title: "ID Proof Requirements",
            details: "Valid government photo ID required (Aadhaar, Passport, Driving License, Voter ID). Digital copies accepted."
        },
        {
            id: 4,
            category: "Health",
            title: "COVID-19 Guidelines",
            details: "Masks recommended but not mandatory. Sanitization kits provided to all passengers. Check state-specific guidelines."
        },
        {
            id: 5,
            category: "Special Assistance",
            title: "Passengers with Disabilities",
            details: "Notify us at least 48 hours in advance. Wheelchair assistance available at all airports. Guide dogs allowed with documents."
        },
        {
            id: 6,
            category: "Infants",
            title: "Traveling with Infants",
            details: "Infants under 2 years travel at 10% of adult fare. Bassinets available on request for flights over 2 hours."
        },
        {
            id: 7,
            category: "Cancellation",
            title: "Cancellation Policy",
            details: "Full refund if cancelled 24+ hours before departure. 50% refund if cancelled 2-24 hours before. No refund within 2 hours."
        },
        {
            id: 8,
            category: "Loyalty",
            title: "SkyJet Rewards",
            details: "Earn 5 points per ₹100 spent. Redeem points for flights, upgrades, and hotel stays. Elite members get priority services."
        }
    ],
    
    // User Data
    users: [
        {
            id: 1,
            email: "demo@skyjet.co.in",
            password: "demo123",
            name: "Rajesh Kumar",
            memberSince: "2022-05-15",
            tier: "Gold",
            miles: 12500,
            phone: "+91 9876543210"
        }
    ],
    
    // Bookings
    bookings: [
        {
            id: 1001,
            userId: 1,
            type: "flight",
            reference: "SJ7A8B9C",
            flightId: 1,
            passengers: 2,
            totalPrice: 51998,
            status: "confirmed",
            date: "2023-11-20"
        }
    ]
};

// SkyJet API Object
const SkyJetAPI = {
    // Get city name from airport code
    getCityName: function(code) {
        return INDIAN_CITIES[code]?.name || code;
    },
    
    // Get full city info
    getCityInfo: function(code) {
        return INDIAN_CITIES[code] || { name: code, airport: code + ' Airport', region: 'Unknown' };
    },
    
    // Simulate API delay
    delay: function(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    // Flight API Methods
    searchFlights: async function(from, to, date) {
        await this.delay(800); // Simulate network delay
        
        let results = mockDatabase.flights;
        
        // Filter by from airport
        if (from) {
            results = results.filter(flight => flight.from === from);
        }
        
        // Filter by to airport
        if (to) {
            results = results.filter(flight => flight.to === to);
        }
        
        // Filter by date
        if (date) {
            results = results.filter(flight => flight.date === date);
        } else {
            // Default to today if no date specified
            const today = new Date().toISOString().split('T')[0];
            results = results.filter(flight => flight.date === today);
        }
        
        // Filter out if same city
        results = results.filter(flight => flight.from !== flight.to);
        
        if (results.length === 0) {
            // Generate some default flights if no results
            if (from && to && from !== to) {
                return this.generateDefaultFlights(from, to, date);
            }
        }
        
        // Sort by price and departure time
        results.sort((a, b) => {
            if (a.price !== b.price) return a.price - b.price;
            return a.departure.localeCompare(b.departure);
        });
        
        return results.slice(0, 8); // Return top 8 results
    },
    
    // Generate default flights when no results found
    generateDefaultFlights: function(from, to, date) {
        const flights = [];
        const dateStr = date || new Date().toISOString().split('T')[0];
        const airlines = ['SkyJet Airways', 'IndiGo', 'Air India', 'SpiceJet', 'Vistara'];
        
        // Generate 3-5 flights
        const numFlights = 3 + Math.floor(Math.random() * 3);
        
        for (let i = 0; i < numFlights; i++) {
            const airline = airlines[Math.floor(Math.random() * airlines.length)];
            const flightCode = airline === 'SkyJet Airways' ? 'SJ' : 
                              airline === 'IndiGo' ? '6E' :
                              airline === 'Air India' ? 'AI' :
                              airline === 'SpiceJet' ? 'SG' : 'UK';
            
            const departureHour = 6 + Math.floor(Math.random() * 15); // 6 AM to 9 PM
            const departureMinute = Math.floor(Math.random() * 12) * 5; // 0, 5, 10, ... 55
            
            const durationHours = 1 + Math.floor(Math.random() * 4);
            const durationMinutes = Math.floor(Math.random() * 60);
            
            const arrivalHour = (departureHour + durationHours) % 24;
            const arrivalMinute = (departureMinute + durationMinutes) % 60;
            
            // Price based on distance (simulated)
            const basePrice = 3000 + Math.floor(Math.random() * 10000);
            const businessPrice = basePrice * 2.5;
            
            // Economy flight
            flights.push({
                id: 1000 + i * 2,
                airline: airline,
                flightNo: `${flightCode}${700 + i}`,
                from: from,
                to: to,
                departure: `${departureHour.toString().padStart(2, '0')}:${departureMinute.toString().padStart(2, '0')}`,
                arrival: `${arrivalHour.toString().padStart(2, '0')}:${arrivalMinute.toString().padStart(2, '0')}`,
                duration: `${durationHours}h ${durationMinutes}m`,
                stops: Math.random() > 0.7 ? '1 Stop' : 'Non-stop',
                price: basePrice,
                class: 'Economy',
                seats: 20 + Math.floor(Math.random() * 50),
                date: dateStr
            });
            
            // Business class flight (50% chance)
            if (Math.random() > 0.5) {
                flights.push({
                    id: 1000 + i * 2 + 1,
                    airline: airline,
                    flightNo: `${flightCode}${700 + i}B`,
                    from: from,
                    to: to,
                    departure: `${departureHour.toString().padStart(2, '0')}:${departureMinute.toString().padStart(2, '0')}`,
                    arrival: `${arrivalHour.toString().padStart(2, '0')}:${arrivalMinute.toString().padStart(2, '0')}`,
                    duration: `${durationHours}h ${durationMinutes}m`,
                    stops: 'Non-stop',
                    price: businessPrice,
                    class: 'Business',
                    seats: 5 + Math.floor(Math.random() * 15),
                    date: dateStr
                });
            }
        }
        
        return flights;
    },
    
    getFlight: async function(id) {
        await this.delay(600);
        return mockDatabase.flights.find(flight => flight.id === id) || null;
    },
    
    // Hotel API Methods
    searchHotels: async function(destination) {
        await this.delay(700);
        
        let results = mockDatabase.hotels;
        
        if (destination) {
            results = results.filter(hotel => 
                hotel.location.toLowerCase().includes(destination.toLowerCase()));
        }
        
        // Sort by rating and price
        results.sort((a, b) => {
            if (b.rating !== a.rating) return b.rating - a.rating;
            return a.price - b.price;
        });
        
        return results.slice(0, 6);
    },
    
    getHotel: async function(id) {
        await this.delay(600);
        return mockDatabase.hotels.find(hotel => hotel.id === id) || null;
    },
    
    // Car Rental API Methods
    searchCars: async function(type) {
        await this.delay(600);
        
        let results = mockDatabase.cars;
        
        if (type && type !== "All") {
            results = results.filter(car => 
                car.type.toLowerCase().includes(type.toLowerCase()));
        }
        
        return results;
    },
    
    getCar: async function(id) {
        await this.delay(600);
        return mockDatabase.cars.find(car => car.id === id) || null;
    },
    
    // Holiday Packages API Methods
    searchHolidays: async function(destination) {
        await this.delay(700);
        
        let results = mockDatabase.holidays;
        
        if (destination && destination !== "All") {
            results = results.filter(holiday => 
                holiday.destination.toLowerCase().includes(destination.toLowerCase()));
        }
        
        return results;
    },
    
    getHoliday: async function(id) {
        await this.delay(600);
        return mockDatabase.holidays.find(holiday => holiday.id === id) || null;
    },
    
    // Deals API Methods
    getDeals: async function(type) {
        await this.delay(500);
        
        let results = mockDatabase.deals;
        
        if (type) {
            results = results.filter(deal => deal.type === type);
        }
        
        return results;
    },
    
    // Information API Methods
    getInformation: async function() {
        await this.delay(500);
        return mockDatabase.information;
    },
    
    // User Authentication
    login: async function(email, password) {
        await this.delay(1200);
        
        const user = mockDatabase.users.find(u => 
            u.email === email && u.password === password);
        
        if (user) {
            return {
                success: true,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    memberSince: user.memberSince,
                    tier: user.tier,
                    miles: user.miles,
                    phone: user.phone
                }
            };
        } else {
            // Create new user for demo
            const newUser = {
                id: mockDatabase.users.length + 1,
                email: email,
                password: password,
                name: email.split('@')[0].replace('.', ' '),
                memberSince: new Date().toISOString().split('T')[0],
                tier: "Silver",
                miles: 0,
                phone: "+91 0000000000"
            };
            
            mockDatabase.users.push(newUser);
            
            return {
                success: true,
                user: {
                    id: newUser.id,
                    name: newUser.name,
                    email: newUser.email,
                    memberSince: newUser.memberSince,
                    tier: newUser.tier,
                    miles: newUser.miles,
                    phone: newUser.phone
                },
                message: "Welcome to SkyJet Airways! Your account has been created."
            };
        }
    },
    
    // Get booking details
    getBooking: async function(reference) {
        await this.delay(800);
        
        const booking = mockDatabase.bookings.find(b => b.reference === reference);
        
        if (booking) {
            let details = {};
            
            if (booking.type === "flight") {
                details.flight = mockDatabase.flights.find(f => f.id === booking.flightId);
            }
            
            return {
                success: true,
                booking: {
                    ...booking,
                    details: details
                }
            };
        } else {
            return {
                success: false,
                message: "Booking not found. Please check your reference number."
            };
        }
    },
    
    // Get flight status
    getFlightStatus: async function(flightNo) {
        await this.delay(800);
        
        // Find flight in database
        const flight = mockDatabase.flights.find(f => f.flightNo === flightNo);
        
        if (flight) {
            const statuses = ["On Time", "Boarding", "Delayed by 15 mins", "Departed"];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            const gate = Math.floor(Math.random() * 30) + 1;
            
            return {
                success: true,
                flight: flight,
                status: randomStatus,
                gate: gate,
                terminal: "T" + (Math.floor(Math.random() * 3) + 1),
                checkinCounter: Math.floor(Math.random() * 50) + 1
            };
        } else {
            // Generate fake status for demo
            const cities = Object.keys(INDIAN_CITIES);
            const from = cities[Math.floor(Math.random() * cities.length)];
            const to = cities[Math.floor(Math.random() * cities.length)];
            
            return {
                success: true,
                flight: {
                    flightNo: flightNo,
                    airline: "SkyJet Airways",
                    from: from,
                    to: to,
                    departure: "08:30",
                    arrival: "11:45"
                },
                status: "Scheduled",
                gate: 12,
                terminal: "T2",
                checkinCounter: 24
            };
        }
    },
    
    // Apply promo code
    applyPromoCode: async function(code, amount) {
        await this.delay(800);
        
        const deal = mockDatabase.deals.find(d => d.code === code);
        
        if (deal) {
            const discount = parseInt(deal.discount);
            const discountAmount = (amount * discount) / 100;
            const finalAmount = amount - discountAmount;
            
            return {
                success: true,
                discount: discount,
                discountAmount: discountAmount,
                finalAmount: finalAmount,
                message: `Promo code applied! You saved ₹${discountAmount}`
            };
        } else {
            return {
                success: false,
                message: "Invalid promo code"
            };
        }
    },
    
    // Get popular routes
    getPopularRoutes: function() {
        return [
            { from: 'DEL', to: 'BOM', name: 'Delhi → Mumbai' },
            { from: 'BOM', to: 'BLR', name: 'Mumbai → Bangalore' },
            { from: 'DEL', to: 'BLR', name: 'Delhi → Bangalore' },
            { from: 'BLR', to: 'MAA', name: 'Bangalore → Chennai' },
            { from: 'DEL', to: 'GOI', name: 'Delhi → Goa' },
            { from: 'BOM', to: 'GOI', name: 'Mumbai → Goa' },
            { from: 'BLR', to: 'COK', name: 'Bangalore → Kochi' },
            { from: 'MAA', to: 'TRV', name: 'Chennai → Trivandrum' },
            { from: 'BLR', to: 'MAD', name: 'Bangalore → Madurai' },
            { from: 'HYD', to: 'COK', name: 'Hyderabad → Kochi' }
        ];
    },
    
    // Get South Indian cities
    getSouthIndianCities: function() {
        return Object.keys(INDIAN_CITIES).filter(code => 
            ['BLR', 'MAA', 'HYD', 'COK', 'TRV', 'CJB', 'TRZ', 'MAD', 'VGA', 'TIR'].includes(code)
        );
    }
};

// Make API available globally
window.SkyJetAPI = SkyJetAPI;

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SkyJetAPI;
}