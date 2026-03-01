// ================================================================
//  AMIT PRIME WHEELS — Static Data
// ================================================================

const APW_DATA = {
  cars: [
    { id: 1,  name: "Maruti Swift",        model: "VXi AMT",             category: "Hatchback", city: "Delhi",     price: 1299, fuel: "Petrol",   transmission: "Automatic", seats: 5, mileage: 23, year: 2023, color: "Pearl Red",          available: true,  rating: 4.8, reviews: 124, image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&h=500&fit=crop&q=80", features: ["AC","Bluetooth","USB Charging","Airbags","ABS","Power Windows","Central Locking","Parking Sensors"] },
    { id: 2,  name: "Hyundai i20",         model: "Asta 1.2T",           category: "Hatchback", city: "Mumbai",    price: 1499, fuel: "Petrol",   transmission: "Automatic", seats: 5, mileage: 20, year: 2023, color: "Typhoon Silver",     available: true,  rating: 4.7, reviews: 98,  image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=500&fit=crop&q=80", features: ["Sunroof","Bose Audio","Wireless Charger","Drive Modes","Lane Assist","ABS","EBD","ESP"] },
    { id: 3,  name: "Tata Punch",          model: "Creative",            category: "Hatchback", city: "Bangalore", price: 1199, fuel: "Petrol",   transmission: "Manual",    seats: 5, mileage: 19, year: 2023, color: "Daytona Grey",       available: true,  rating: 4.6, reviews: 87,  image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=500&fit=crop&q=80", features: ["AC","Touchscreen","Reverse Camera","Cruise Control","ABS","Airbags"] },
    { id: 4,  name: "Honda City",          model: "ZX CVT",              category: "Sedan",     city: "Delhi",     price: 1899, fuel: "Petrol",   transmission: "Automatic", seats: 5, mileage: 17, year: 2023, color: "Lunar Silver",        available: true,  rating: 4.9, reviews: 203, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop&q=80", features: ["Honda Sensing","LaneWatch","Sunroof","Wireless Charger","Bose 8-Speaker","Ventilated Seats","One-Touch Windows"] },
    { id: 5,  name: "Hyundai Verna",       model: "SX (O) Turbo",        category: "Sedan",     city: "Hyderabad", price: 1799, fuel: "Petrol",   transmission: "Automatic", seats: 5, mileage: 18, year: 2023, color: "Starry Night",       available: true,  rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&h=500&fit=crop&q=80", features: ["Panoramic Sunroof","8-Speed DCT","ADAS","360 Camera","Ventilated Seats","Ambient Lighting"] },
    { id: 6,  name: "Toyota Etios",        model: "VX CNG",              category: "Sedan",     city: "Lucknow",   price: 1399, fuel: "CNG",      transmission: "Manual",    seats: 5, mileage: 24, year: 2022, color: "Silver Metallic",    available: true,  rating: 4.5, reviews: 67,  image: "https://images.unsplash.com/photo-1548863227-3af567fc3b27?w=800&h=500&fit=crop&q=80", features: ["AC","Power Windows","Airbags","ABS","Bluetooth","Aux Input"] },
    { id: 7,  name: "Maruti Dzire",        model: "ZXi Plus AMT",        category: "Sedan",     city: "Kolkata",   price: 1599, fuel: "Petrol",   transmission: "Automatic", seats: 5, mileage: 22, year: 2023, color: "Gallant Red",        available: false, rating: 4.6, reviews: 112, image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&h=500&fit=crop&q=80", features: ["360 Camera","SmartPlay Pro","Suzuki Connect","Keyless Entry","Push Button Start"] },
    { id: 8,  name: "Hyundai Creta",       model: "SX(O) Diesel",        category: "SUV",       city: "Delhi",     price: 2699, fuel: "Diesel",   transmission: "Automatic", seats: 5, mileage: 15, year: 2023, color: "Robust Emerald",     available: true,  rating: 4.9, reviews: 312, image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=500&fit=crop&q=80", features: ["Panoramic Sunroof","Bose 8-Speaker","ADAS Level 2","Ventilated Seats","Ambient Lighting","360 Camera","V2L Technology"] },
    { id: 9,  name: "Kia Seltos",          model: "GTX+ DCT",            category: "SUV",       city: "Mumbai",    price: 2899, fuel: "Petrol",   transmission: "Automatic", seats: 5, mileage: 14, year: 2023, color: "Glacier White Pearl", available: true,  rating: 4.8, reviews: 245, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=500&fit=crop&q=80", features: ["Bose Premium Audio","Panoramic Sunroof","ADAS","Connected Car","Ventilated Seats","Heads-Up Display"] },
    { id: 10, name: "Toyota Innova Crysta", model: "VX Diesel",          category: "SUV",       city: "Bangalore", price: 3499, fuel: "Diesel",   transmission: "Manual",    seats: 7, mileage: 12, year: 2022, color: "Super White",         available: true,  rating: 4.7, reviews: 189, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop&q=80", features: ["Captain Seats","Dual Zone AC","7 Airbags","Rear Entertainment","Push Button Start","PM 2.5 Filter"] },
    { id: 11, name: "Mahindra Thar",       model: "LX Diesel",           category: "SUV",       city: "Delhi",     price: 3199, fuel: "Diesel",   transmission: "Manual",    seats: 4, mileage: 10, year: 2023, color: "Blazing Bronze",     available: true,  rating: 4.8, reviews: 178, image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=500&fit=crop&q=80", features: ["4WD","Low Range Transfer","Sky-Open Roof","Off-Road Tyres","Waterproof Interior","Snorkel Ready"] },
    { id: 12, name: "Tata Nexon EV",       model: "Max LR",              category: "SUV",       city: "Hyderabad", price: 2399, fuel: "Electric", transmission: "Automatic", seats: 5, mileage: 0,  year: 2023, color: "Pristine White",     available: true,  rating: 4.7, reviews: 134, image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=500&fit=crop&q=80", features: ["437km Range","Fast Charging","Zconnect App","Regenerative Braking","ADAS","Wireless Charger","V2V Charging"] },
    { id: 13, name: "MG Hector Plus",      model: "Sharp Pro",           category: "SUV",       city: "Chennai",   price: 2999, fuel: "Petrol",   transmission: "Automatic", seats: 6, mileage: 13, year: 2023, color: "Candy White",        available: false, rating: 4.6, reviews: 95,  image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=500&fit=crop&q=80", features: ["14\" i-Smart Screen","Connected Car","Panoramic Sunroof","Wireless CarPlay","6-Airbags"] },
    { id: 14, name: "BMW 5 Series",        model: "520d Luxury",         category: "Luxury",    city: "Delhi",     price: 8999, fuel: "Diesel",   transmission: "Automatic", seats: 5, mileage: 16, year: 2023, color: "Mineral White",      available: true,  rating: 4.9, reviews: 78,  image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=500&fit=crop&q=80", features: ["Harman Kardon","Gesture Control","Adaptive Suspension","HUD","Panoramic Sunroof","Self-Parking","Massage Seats"] },
    { id: 15, name: "Mercedes C-Class",    model: "C 220d AMG",          category: "Luxury",    city: "Mumbai",    price: 9499, fuel: "Diesel",   transmission: "Automatic", seats: 5, mileage: 15, year: 2023, color: "Obsidian Black",     available: true,  rating: 5.0, reviews: 62,  image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=500&fit=crop&q=80", features: ["MBUX Infotainment","Burmester Audio","MULTIBEAM LED","Adaptive Cruise","Massage Seats","Augmented Navigation"] },
    { id: 16, name: "Audi A4",            model: "Premium Plus 45 TFSI", category: "Luxury",    city: "Bangalore", price: 8499, fuel: "Petrol",   transmission: "Automatic", seats: 5, mileage: 12, year: 2022, color: "Glacier White",      available: true,  rating: 4.8, reviews: 54,  image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=800&h=500&fit=crop&q=80", features: ["Virtual Cockpit","Bang & Olufsen","Matrix LED","S tronic","Drive Select","Qi Charging"] },
  ],

  cities: [
    { name: "Delhi", emoji: "🏛️", tagline: "Capital City" },
    { name: "Mumbai", emoji: "🌊", tagline: "City of Dreams" },
    { name: "Bangalore", emoji: "💻", tagline: "Silicon Valley" },
    { name: "Hyderabad", emoji: "🏰", tagline: "City of Pearls" },
    { name: "Lucknow", emoji: "🕌", tagline: "City of Nawabs" },
    { name: "Kolkata", emoji: "🌉", tagline: "City of Joy" },
    { name: "Chennai", emoji: "🌴", tagline: "Gateway South" },
  ],

  bookings: [
    { id: "APW-2024-001", carId: 8, carName: "Hyundai Creta", carEmoji: "🚙", carCategory: "SUV", carCity: "Delhi", pickupDate: "2024-10-12", returnDate: "2024-10-16", totalDays: 4, totalAmount: 12721, status: "completed", paymentMethod: "Razorpay", paymentId: "pay_PjK92mNqD4Xz", createdAt: "2024-10-10" },
    { id: "APW-2024-002", carId: 4, carName: "Honda City", carEmoji: "🚗", carCategory: "Sedan", carCity: "Delhi", pickupDate: "2024-11-05", returnDate: "2024-11-08", totalDays: 3, totalAmount: 6728, status: "completed", paymentMethod: "Stripe", paymentId: "ch_3Pk4nL2eZvKYlo", createdAt: "2024-11-02" },
    { id: "APW-2024-003", carId: 11, carName: "Mahindra Thar", carEmoji: "🚙", carCategory: "SUV", carCity: "Delhi", pickupDate: "2024-12-20", returnDate: "2024-12-24", totalDays: 4, totalAmount: 15101, status: "active", paymentMethod: "Razorpay", paymentId: "pay_Qq1nR2pTmV3k", createdAt: "2024-12-15" },
    { id: "APW-2024-004", carId: 14, carName: "BMW 5 Series", carEmoji: "🏎️", carCategory: "Luxury", carCity: "Delhi", pickupDate: "2024-09-01", returnDate: "2024-09-03", totalDays: 2, totalAmount: 21238, status: "cancelled", paymentMethod: "Stripe", paymentId: "ch_5Rq2sM3fXwYpn", createdAt: "2024-08-28" },
    { id: "APW-2025-001", carId: 1, carName: "Maruti Swift", carEmoji: "🚘", carCategory: "Hatchback", carCity: "Delhi", pickupDate: "2025-01-10", returnDate: "2025-01-14", totalDays: 4, totalAmount: 6122, status: "pending", paymentMethod: "COD", paymentId: null, createdAt: "2025-01-08" },
  ],

  user: {
    id: "USR-001",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 98765 43210",
    city: "Delhi",
    dob: "1993-05-14",
    joinedDate: "2024-06-01",
    drivingLicense: "DL-2014-0031234",
    avatar: "R",
    totalBookings: 5,
    totalSpent: 62000,
  },

  testimonials: [
    { name: "Priya Mehta", city: "Mumbai", rating: 5, text: "Absolutely seamless experience! Booked a Honda City for our anniversary trip to Pune. The car was spotless, pickup was smooth, and the price was unbeatable. Amit Prime Wheels is my go-to now!", avatar: "P" },
    { name: "Arjun Kapoor", city: "Delhi", rating: 5, text: "Took the Mahindra Thar for a Manali trip — what a beast! The car was in perfect condition and the support team was available throughout. Highly recommend for adventure trips.", avatar: "A" },
    { name: "Sneha Iyer", city: "Bangalore", rating: 4, text: "Used the BMW 5 Series for a client meeting. Premium experience at a very reasonable rate. The booking process was super easy. Will definitely book the Audi next time!", avatar: "S" },
    { name: "Vikram Singh", city: "Hyderabad", rating: 5, text: "Booked Hyundai Creta for my family trip to Ooty. 7 seater would have been better but the Creta was well-maintained. Great value for money. 5 stars without hesitation!", avatar: "V" },
    { name: "Ananya Deshpande", city: "Pune", rating: 5, text: "The Tesla experience was amazing — oh wait, the Tata Nexon EV felt just as futuristic! Zero fuel cost, amazing range, and the charging support at pickup was great.", avatar: "A" },
    { name: "Rohan Nair", city: "Chennai", rating: 4, text: "Booked last minute for a wedding and they delivered. The car was ready on time, clean, and the GPS worked perfectly across Tamil Nadu roads. Solid service!", avatar: "R" },
  ],

  faqs: [
    { q: "What documents are required to rent a car?", a: "You need a valid driving license (minimum 1 year old), any government-issued photo ID (Aadhaar/Passport/PAN), and the renter must be at least 21 years of age." },
    { q: "Is fuel included in the rental price?", a: "No, fuel is not included. The car will be delivered with a full tank, and you are expected to return it with a full tank. If not, refueling charges will apply at ₹15/km." },
    { q: "What is the cancellation policy?", a: "Free cancellation up to 24 hours before pickup. Cancellations within 24 hours attract a charge of 1 day's rental fee. No-shows are charged 100%." },
    { q: "Can I rent a car for an outstation trip?", a: "Yes! All our vehicles are available for outstation trips. Additional charges of ₹10/km beyond 300km/day may apply for some vehicles." },
    { q: "What payment methods are accepted?", a: "We accept Razorpay (UPI, Cards, NetBanking, Wallets), Stripe (International cards), and Cash on Delivery for select cities and categories." },
  ]
};

// Utility: get all unique values for a field
function getUniqueValues(field) {
  return [...new Set(APW_DATA.cars.map(c => c[field]))].sort();
}
