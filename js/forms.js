
function showNotice(el,message,isError=false){
 if(!el)return;
 el.textContent=message;
 el.className="notice show"+(isError?" error":"");
}

// PROVIDER REGISTRATION


function handleProviderForm(){
 const form=document.getElementById("providerForm");
 if(!form)return;

 form.addEventListener("submit",e=>{
  e.preventDefault();
  if(!form.reportValidity())return;

  const d=Object.fromEntries(new FormData(form).entries());

  if(d.password !== d.confirmPassword){
   showNotice(
    document.getElementById("formNotice"),
    "Passwords do not match.",
    true
   );
   return;
  }

  const imageFile=form.elements.imageFile.files[0];

  if(imageFile && !imageFile.type.startsWith("image/")){
   showNotice(
    document.getElementById("formNotice"),
    "Please select a valid image file.",
    true
   );
   return;
  }

  if(imageFile && imageFile.size > 1024*1024){
   showNotice(
    document.getElementById("formNotice"),
    "Image size must be less than 1 MB.",
    true
   );
   return;
  }

  const saveProvider = imageData => {
   const {confirmPassword,imageFile,...providerData}=d;

   DB.addProvider({
    ...providerData,
    experience:Number(d.experience),
    image:imageData || "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80"
   });

   form.reset();

   showNotice(
    document.getElementById("formNotice"),
    "Registration submitted successfully! Your profile is waiting for admin approval."
   );
  };

  if(imageFile){
   const reader=new FileReader();

   reader.onload=()=>{
    saveProvider(reader.result);
   };

   reader.onerror=()=>{
    showNotice(
     document.getElementById("formNotice"),
     "Unable to upload image. Please try again.",
     true
    );
   };

   reader.readAsDataURL(imageFile);
  }else{
   saveProvider("");
  }
 });
}


// CUSTOMER REGISTRATION
function handleCustomerForm(){
 const form=document.getElementById("customerForm");
 if(!form)return;

 form.addEventListener("submit",e=>{
  e.preventDefault();
  if(!form.reportValidity())return;

  const d=Object.fromEntries(new FormData(form).entries());

  // Password is deliberately not stored in LocalStorage.
  const customer=DB.addCustomer({
   name:d.name,
   email:d.email,
   phone:d.phone,
   area:d.area
  });

  if(!customer){
   showNotice(
    document.getElementById("customerNotice"),
    "This email is already registered. Please use another email.",
    true
   );
   return;
  }

  form.reset();

  showNotice(
   document.getElementById("customerNotice"),
   "Customer profile created successfully! Secure login setup is still pending."
  );
 });
}

// LOGIN

function handleLoginForm(){
 const form=document.getElementById("loginForm");
 if(!form)return;

 form.addEventListener("submit",e=>{
  e.preventDefault();
  if(!form.reportValidity())return;

  const d=Object.fromEntries(new FormData(form).entries());

  if(d.role==="Admin"){
   if(
    d.email.trim().toLowerCase()==="admin@kaamconnect.com" &&
    d.password==="KCAdmin@2026"
   ){
    sessionStorage.setItem("kc_admin_demo_session","active");
    window.location.href="admin.html";
   }else{
    showNotice(
     document.getElementById("loginNotice"),
     "Incorrect Admin email or password.",
     true
    );
   }
   return;
  }

  if(d.role==="Provider"){
   const provider=DB.allProviders().find(p=>
    String(p.email||"").trim().toLowerCase()===d.email.trim().toLowerCase() &&
    p.password===d.password
   );

   if(!provider){
    showNotice(document.getElementById("loginNotice"),"Incorrect email or password.",true);
    return;
   }

   if(provider.approvalStatus!=="Approved"){
    showNotice(document.getElementById("loginNotice"),"Your provider account is waiting for admin approval.",true);
    return;
   }

   sessionStorage.setItem("kc_provider_demo_id",provider.id);
   window.location.href="provider-dashboard.html";
   return;
  }

  showNotice(
   document.getElementById("loginNotice"),
   "Customer login is not connected yet.",
   true
  );
 });
}

// BOOKING
function handleBookingForm(){
 const form=document.getElementById("bookingForm");
 if(!form)return;

 const params=new URLSearchParams(location.search);
 const provider=DB.getProvider(params.get("provider"));

 if(provider&&form.elements.providerId){
  form.elements.providerId.value=provider.id;
  form.elements.service.value=provider.category;
 }

 form.addEventListener("submit",e=>{
  e.preventDefault();
  if(!form.reportValidity())return;

  const d=Object.fromEntries(new FormData(form).entries());

  DB.addBooking(d);
  form.reset();

  showNotice(
   document.getElementById("formNotice"),
   "Booking request saved successfully in this browser."
  );
 });
}

// CONTACT
function handleContactForm(){
 const form=document.getElementById("contactForm");
 if(!form)return;

 form.addEventListener("submit",e=>{
  e.preventDefault();
  if(!form.reportValidity())return;

  DB.addContact(Object.fromEntries(new FormData(form).entries()));
  form.reset();

  showNotice(
   document.getElementById("formNotice"),
   "Thank you! Your demo inquiry has been saved."
  );
 });
}

// REVIEWS
function handleReviewForm(){
 const form=document.getElementById("reviewForm");
 if(!form)return;

 form.addEventListener("submit",e=>{
  e.preventDefault();
  if(!form.reportValidity())return;

  const d=Object.fromEntries(new FormData(form).entries());

  DB.addReview(d);
  form.reset();

  showNotice(
   document.getElementById("reviewNotice"),
   "Your review has been saved in this browser."
  );
 });
}
