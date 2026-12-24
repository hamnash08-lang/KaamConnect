
/* KaamConnect demo data layer.
   Uses browser LocalStorage, not a server-side database. */

const DB = (() => {
  const KEYS = {
    providers: "kc_providers",
    customers: "kc_customers",
    bookings: "kc_bookings",
    reviews: "kc_reviews",
    contacts: "kc_contacts",
    payments: "kc_payments",
  };

  const seedProviders = [
    {id:"p101",name:"Usman Electric Works",person:"Usman Ali",category:"Electrician",area:"D Ground",experience:7,rating:4.9,reviews:38,phone:"0300-1112233",description:"Home wiring, switches, fans and electrical troubleshooting.",image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80",verified:true},
    {id:"p102",name:"Hassan Plumbing Services",person:"Hassan Raza",category:"Plumber",area:"Madina Town",experience:5,rating:4.8,reviews:26,phone:"0301-2223344",description:"Leak repair, bathroom fittings, taps and water supply solutions.",image:"https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=80",verified:true},
    {id:"p103",name:"Cool Care AC Services",person:"Bilal Ahmed",category:"AC Repair",area:"Peoples Colony",experience:8,rating:4.9,reviews:51,phone:"0302-3334455",description:"AC installation, gas charging, seasonal maintenance and repair.",image:"https://images.unsplash.com/photo-1631545806609-7b6d7b9a1d9e?auto=format&fit=crop&w=900&q=80",verified:true},
    {id:"p104",name:"Sparkle Home Cleaning",person:"Sana Tariq",category:"Home Cleaning",area:"Susan Road",experience:4,rating:4.7,reviews:19,phone:"0303-4445566",description:"Reliable home cleaning and deep-cleaning services.",image:"https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",verified:false},
    {id:"p105",name:"WoodCraft Carpentry",person:"Imran Shah",category:"Carpenter",area:"Jinnah Colony",experience:10,rating:4.8,reviews:42,phone:"0304-5556677",description:"Custom shelves, doors, furniture repair and woodwork.",image:"https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80",verified:true},
    {id:"p106",name:"Bright Walls Painters",person:"Naveed Iqbal",category:"Painter",area:"Samanabad",experience:6,rating:4.6,reviews:17,phone:"0305-6667788",description:"Interior painting, wall finishing and colour consultation.",image:"https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80",verified:false},
    {id:"p107",name:"TechFix Computer Care",person:"Adeel Malik",category:"Computer Repair",area:"Gulberg",experience:5,rating:4.8,reviews:31,phone:"0306-7778899",description:"Laptop troubleshooting, software installation and hardware support.",image:"https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",verified:true}
  ];

  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch (e) {
      return [];
    }
  }

  function write(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
    return data;
  }

  function init() {
    if (!localStorage.getItem(KEYS.providers)) {
      write(KEYS.providers, seedProviders);
    }
  }

  // PROVIDERS

  function allProviders() {
    init();
    return read(KEYS.providers);
  }

  function getProvider(id) {
    return allProviders().find(p => p.id === id);
  }

  function addProvider(provider) {
    const list = allProviders();

    provider.id = "p" + Date.now();
    provider.verified = false;
    provider.approvalStatus = "Pending";
    provider.rating = 0;
    provider.reviews = 0;

    list.unshift(provider);
    write(KEYS.providers, list);

    return provider;
  }
  function updateProvider(id, updates) {
  const list = allProviders();
  const index = list.findIndex(p => p.id === id);

  if (index === -1) return false;

  const current = list[index];

  list[index] = {
    ...current,
    ...updates,
    id: current.id,
    approvalStatus: current.approvalStatus,
    verified: current.verified,
    rating: current.rating,
    reviews: current.reviews
  };

  write(KEYS.providers, list);

  return list[index];
}

  function approveProvider(id) {
    const list = allProviders();
    const provider = list.find(p => p.id === id);

    if (!provider) return false;

    provider.approvalStatus = "Approved";
    provider.verified = true;

    write(KEYS.providers, list);
    return true;
  }

  function rejectProvider(id) {
    const list = allProviders();
    const provider = list.find(p => p.id === id);

    if (!provider) return false;

    provider.approvalStatus = "Rejected";
    provider.verified = false;

    write(KEYS.providers, list);
    return true;
  }
  // DELETE PROVIDER
function deleteProvider(id) {
  const list = allProviders();

  const provider = list.find(p => p.id === id);

  if (!provider) return false;

  // Protect existing sample providers
  if (!provider.approvalStatus) return false;

  const updatedList = list.filter(p => p.id !== id);

  write(KEYS.providers, updatedList);

  return true;
}

  // CUSTOMERS

  function allCustomers() {
    return read(KEYS.customers);
  }

  function getCustomerByEmail(email) {
    const normalizedEmail = String(email || "").trim().toLowerCase();

    return allCustomers().find(
      customer => customer.email.toLowerCase() === normalizedEmail
    );
  }

  function addCustomer(customer) {
    const list = allCustomers();
    const email = String(customer.email || "").trim().toLowerCase();

    if (!email || list.some(c => c.email.toLowerCase() === email)) {
      return false;
    }

    // Only safe profile information is stored.
    // Passwords are deliberately not saved in LocalStorage.
    const newCustomer = {
      id: "c" + Date.now(),
      name: String(customer.name || "").trim(),
      email: email,
      phone: String(customer.phone || "").trim(),
      area: String(customer.area || "").trim(),
      role: "Customer",
      createdAt: new Date().toLocaleString()
    };

    list.unshift(newCustomer);
    write(KEYS.customers, list);

    return newCustomer;
  }

  // BOOKINGS

  function addBooking(booking) {
    const list = read(KEYS.bookings);

    booking.id = "b" + Date.now();
    booking.status = "Pending";
    booking.createdAt = new Date().toLocaleString();

    list.unshift(booking);
    write(KEYS.bookings, list);

    return booking;
  }
  // PROVIDER QUOTATION
function setBookingQuote(id, amount, note) {
  const list = read(KEYS.bookings);
  const booking = list.find(b => b.id === id);

  if (!booking || Number(amount) <= 0) return false;

  booking.quoteAmount = Number(amount);
  booking.quoteNote = String(note || "").trim();
  booking.quotedAt = new Date().toLocaleString();
  booking.status = "Quoted";

  write(KEYS.bookings, list);
  return true;
}
// CUSTOMER QUOTATION RESPONSE
function respondToQuote(id, decision) {
  const list = read(KEYS.bookings);
  const booking = list.find(b => b.id === id);

  if (!booking || booking.status !== "Quoted") return false;

  if (decision === "Approve") {
    booking.status = "Awaiting Confirmation Fee";
  } else if (decision === "Reject") {
    booking.status = "Quote Rejected";
  } else {
    return false;
  }

  booking.quoteResponseAt = new Date().toLocaleString();

  write(KEYS.bookings, list);
  return true;
}
// BOOKING CONFIRMATION FEE
function addConfirmationPayment(bookingId, method, reference = "") {
  const bookings = read(KEYS.bookings);
  const booking = bookings.find(b => b.id === bookingId);

  if (!booking || booking.status !== "Awaiting Confirmation Fee") {
    return false;
  }

  const allowedMethods = ["JazzCash", "Easypaisa", "Bank Transfer", "Cash"];

  if (!allowedMethods.includes(method)) return false;

  const payments = read(KEYS.payments);

  const payment = {
    id: "pay" + Date.now(),
    bookingId: bookingId,
    customerName: booking.customerName,
    amount: 200,
    method: method,
    reference: String(reference).trim(),
    status: method === "Cash" ? "Pending Collection" : "Pending Verification",
    createdAt: new Date().toLocaleString()
  };

  payments.unshift(payment);
  write(KEYS.payments, payments);

  booking.status = "Confirmation Fee Submitted";
  write(KEYS.bookings, bookings);

  return payment;
}

  // REVIEWS

  function addReview(review) {
    const list = read(KEYS.reviews);

    review.id = "r" + Date.now();
    review.createdAt = new Date().toLocaleString();

    list.unshift(review);
    write(KEYS.reviews, list);

    return review;
  }

  // CONTACT MESSAGES

  function addContact(contact) {
    const list = read(KEYS.contacts);

    contact.id = "c" + Date.now();
    contact.createdAt = new Date().toLocaleString();

    list.unshift(contact);
    write(KEYS.contacts, list);

    return contact;
  }

  return {
    init,

    allProviders,
    getProvider,
    addProvider,
    updateProvider,
    approveProvider,
    rejectProvider,
    deleteProvider,

    allCustomers,
    getCustomerByEmail,
    addCustomer,

    addBooking,
    addReview,
    addContact,
    setBookingQuote,
    respondToQuote,
    addConfirmationPayment,

    allBookings: () => read(KEYS.bookings),
    allReviews: () => read(KEYS.reviews),
    allPayments: () => read(KEYS.payments),
  };
})();

DB.init();
