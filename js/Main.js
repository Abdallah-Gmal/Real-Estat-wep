
//  -------------[Start nav Sections ]---------

const nav = document.querySelector(".nav");
const buy_nav = document.querySelector(".buy_nav");
const pop_container = document.querySelector(".pop_container");
const buy_items = document.querySelector(".buy_items");

if (buy_nav) {
  buy_nav.addEventListener("click", () => {
    const all_items_nav = document.querySelectorAll(".all_items_nav");
    all_items_nav.forEach((item) => {
      item.classList.remove("active");
    });
    pop_container.classList.add("active");
    buy_items.classList.add("active");
  });
}

if (pop_container) {
  document.addEventListener("click", (e) => {
    if (
      !nav.contains(e.target) &&
      !pop_container.contains(e.target) &&
      !buy_items.contains(e.target)
    ) {
      pop_container.classList.remove("active");
    }
  });
}

// start Rent_items
const Rent_nav = document.querySelector(".Rent_nav");
const Rent_items = document.querySelector(".Rent_items");

if (Rent_nav) {
  Rent_nav.addEventListener("click", () => {
    const all_items_nav = document.querySelectorAll(".all_items_nav");
    all_items_nav.forEach((item) => {
      item.classList.remove("active");
    });

    pop_container.classList.add("active");
    Rent_items.classList.add("active");
  });
}

// start Sale
const sale_nav = document.querySelector(".sale_nav");
const sale_items = document.querySelector(".sale_items");

if (sale_nav) {
  sale_nav.addEventListener("click", () => {
    const all_items_nav = document.querySelectorAll(".all_items_nav");
    all_items_nav.forEach((item) => {
      item.classList.remove("active");
    });

    pop_container.classList.add("active");
    sale_items.classList.add("active");
  });
}
// start Mortgage
const Mortgage_nav = document.querySelector(".Mortgage_nav");
const Mortgage_items = document.querySelector(".Mortgage_items");
if (Mortgage_nav) {
  Mortgage_nav.addEventListener("click", () => {
    const all_items_nav = document.querySelectorAll(".all_items_nav");
    all_items_nav.forEach((item) => {
      item.classList.remove("active");
    });

    pop_container.classList.add("active");
    Mortgage_items.classList.add("active");
  });
}
// start New  & Insinght
const New_e_Insights_nav = document.querySelector(".New_e_Insights_nav");
const New_e_Insights_items = document.querySelector(".New_e_Insights_items");

if (New_e_Insights_nav) {
  New_e_Insights_nav.addEventListener("click", () => {
    const all_items_nav = document.querySelectorAll(".all_items_nav");
    all_items_nav.forEach((item) => {
      item.classList.remove("active");
    });

    pop_container.classList.add("active");
    New_e_Insights_items.classList.add("active");
  });
}

// start Manage
const Manage_nav = document.querySelector(".Manage_nav");
const Manage_items = document.querySelector(".Manage_items");

if (Manage_nav) {
  Manage_nav.addEventListener("click", () => {
    const all_items_nav = document.querySelectorAll(".all_items_nav");
    all_items_nav.forEach((item) => {
      item.classList.remove("active");
    });

    pop_container.classList.add("active");
    Manage_items.classList.add("active");
  });
}
// start Advertise
const Advertise_nav = document.querySelector(".Advertise_nav");
const Advertise_items = document.querySelector(".Advertise_items");
if (Advertise_nav) {
  Advertise_nav.addEventListener("click", () => {
    const all_items_nav = document.querySelectorAll(".all_items_nav");
    all_items_nav.forEach((item) => {
      item.classList.remove("active");
    });

    pop_container.classList.add("active");
    Advertise_items.classList.add("active");
  });
}

//  -----------------[ Start Search Section  ] ----------------

const content_search = document.querySelector(".content_search");
const title_city_groupe = document.querySelector(".title_city_groupe");
if (title_city_groupe) {
  title_city_groupe.addEventListener("click", () => {
    content_search.classList.toggle("active");

    if (content_search.classList.contains("active")) {
      title_city_groupe.innerHTML = `Step Into Your City  <i class="fa-solid fa-caret-up"></i> `;
    } else {
      title_city_groupe.innerHTML = `Step Into Your City <i class="fa-solid fa-caret-down"></i> `;
    }
  });
}

const search_input_nav = document.querySelector(".search_input_nav");
const cityItems = document.querySelectorAll(".name_li");

if (search_input_nav) {
  search_input_nav.addEventListener("input", () => {
    let val = search_input_nav.value.trim().toLowerCase();

    let c1 = val.charAt(0);
    let c2 = val.charAt(1);
    let c3 = val.charAt(2);
    let c4 = val.charAt(3);
    let c5 = val.charAt(4);
    let c6 = val.charAt(5);
    let c7 = val.charAt(6);
    let c8 = val.charAt(7);
    let c9 = val.charAt(8);
    let c10 = val.charAt(9);
    let c11 = val.charAt(10);
    let c12 = val.charAt(11);

    cityItems.forEach((li) => {
      let cityName = li.querySelector("a").textContent.trim().toLowerCase();

      if (
        (c1 === "" || cityName.charAt(0) === c1) &&
        (c2 === "" || cityName.charAt(1) === c2) &&
        (c3 === "" || cityName.charAt(2) === c3) &&
        (c4 === "" || cityName.charAt(3) === c4) &&
        (c5 === "" || cityName.charAt(4) === c5) &&
        (c6 === "" || cityName.charAt(5) === c6) &&
        (c7 === "" || cityName.charAt(6) === c7) &&
        (c8 === "" || cityName.charAt(7) === c8) &&
        (c9 === "" || cityName.charAt(8) === c9) &&
        (c10 === "" || cityName.charAt(9) === c10) &&
        (c11 === "" || cityName.charAt(10) === c11) &&
        (c12 === "" || cityName.charAt(11) === c12)
      ) {
        li.classList.remove("hidden");
      } else {
        li.classList.add("hidden");
      }
    });
  });
}

//  -------------[End nav Sections ]---------

//  -------------[Start Favorite Cart ]---------
let favorit_cart = document.querySelector(".favorit_cart");
let btn_show_cart = document.querySelector(".btn_show_cart");
if (btn_show_cart) {
  btn_show_cart.addEventListener("click", () => {
    favorit_cart.classList.toggle("active");
  });
}

if (favorit_cart) {
  document.addEventListener("click", function (e) {
    // لو الدوسة مش على favorit_cart ولا جواه
    if (!favorit_cart.contains(e.target)) {
      favorit_cart.classList.remove("active");
    }
  });
}


//  -------------[Start Add and Delet From Cart ]---------

let container_item_favorit = document.querySelector(".middel_content");
let add_to_cart = document.querySelectorAll(".btn_add_cart");

let favorit_items = JSON.parse(localStorage.getItem("favorit_items")) || [];

if (container_item_favorit) {
  favorit_items.forEach((htmlItem) => {
    container_item_favorit.innerHTML += htmlItem;
  });
}
add_to_cart.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.add("text-orange-500");
    let single_item = btn.closest(".single_item");
    let itemId = single_item.dataset.cart;

    if (!favorit_items.find((itm) => itm.includes(`data-cart="${itemId}"`))) {
      let itemHTML = single_item.outerHTML;
      container_item_favorit.innerHTML += itemHTML;

      favorit_items.push(itemHTML);
      localStorage.setItem("favorit_items", JSON.stringify(favorit_items));
    }
  });
});

function updateHeartButtons() {
  let btn_heart_list = document.querySelectorAll(".heart_list");

  btn_heart_list.forEach((btn) => {
    let single_item = btn.closest(".single_item");
    let itemId = single_item.dataset.cart;

    let exists = favorit_items.find((itm) =>
      itm.includes(`data-cart="${itemId}"`)
    );

    if (exists) {
      btn.classList.add("text-orange-500");
    } else {
      btn.classList.remove("text-orange-500");
    }
  });
}

updateHeartButtons();

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete_from_cart")) {
    let itm_in_cart = e.target.closest(".single_item");
    let itemId = itm_in_cart.dataset.cart;

    itm_in_cart.remove();

    favorit_items = favorit_items.filter(
      (itm) => !itm.includes(`data-cart="${itemId}"`)
    );
    localStorage.setItem("favorit_items", JSON.stringify(favorit_items));

    updateHeartButtons();
  }
});

//  -------------[ Start Add and Delet FROM cART ]---------
//  -------------[ End Favorite Cart ]---------



//  -------------[Start Chaging Main Screen Img ]---------

const images = [
  "img/house_1.jpg",
  "img/house_2.jpg",
  "img/house_3.jpg",
  "img/house_4.jpg",
  "img/house_5.jpg",
];

let index = 0;
const slider = document.getElementById("slider");
if (slider) {
  // تغيير الصورة كل 4 ثواني

  setInterval(() => {
    index = (index + 1) % images.length; // لو وصل لآخر صورة يرجع لأول وحدة
    slider.src = images[index];
  }, 4000);
}

//  -------------[End Chaning Main Screen Img ]---------
//  -------------[ Start The 3 units ]---------
let the_3_units = document.querySelectorAll(".the_3_units a")
the_3_units.forEach((img)=>{
  img.addEventListener("click",()=>{
const att_img = img.getAttribute("data-value")
    const url = `Details_items.html?value=${att_img}`;
    window.open(url, "_blank"); 
})
})
//  -------------[ end The 3 units ]---------

//  -------------[ Start exclusive]---------

const btn_exclusive = document.querySelector(".btn_exclusive")
if(btn_exclusive){
btn_exclusive.addEventListener("click",()=>{
    const url = `Details_items.html?value=4`;
    window.open(url, "_blank"); 
  
})}


const btn_More_Unit_Details =document.querySelector(".btn_More_Unit_Details")
if(btn_More_Unit_Details){
btn_More_Unit_Details.addEventListener("click",()=>{
    const url = `Details_items.html?value=5`;
    window.open(url, "_blank"); 
  
})}


const img_most_luxurious  = document.querySelectorAll(".img_most_luxurious")

img_most_luxurious.forEach((img)=>{
  img.addEventListener("click",()=>{
    const url = `Details_items.html?value=7`;
    window.open(url, "_blank"); 
  })
})
//  -------------[ End exclusive]---------
//  -------------[ Start listing  ]---------
const filter_btns = document.querySelectorAll(".filter-btn");
const box_items_listing = document.querySelectorAll(".box_items");

filter_btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filter_btns.forEach((btn_color) => {
      btn_color.classList.remove("active");
    });
    const target_btn = btn.dataset.target;

    btn.classList.add("active");

    box_items_listing.forEach((box) => {
      box.classList.add("active");
    });

    const current_cata = document.querySelector(`.${target_btn}`);
    if (current_cata) {
      current_cata.classList.remove("active");
    }
  });
});

//  -------------[End listing  ]---------

//  -------------[Start Swiper ]---------
var swiper = new Swiper(".mySwiper", {
  loop: true, // يخلي السلايدر يلف بشكل دائري
  slidesPerView: 1, // يظهر Slide واحد فقط
  spaceBetween: 10, // مسافة بين السلايدات
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
});

var swiperContainer = document.querySelector(".mySwiper");

if (swiperContainer) {
  swiperContainer.addEventListener("mouseenter", function () {
    swiper.autoplay.stop();
  });

  swiperContainer.addEventListener("mouseleave", function () {
    swiper.autoplay.start();
  });
}
//  -------------[End Swiper ]---------
// ---------- [ Start full map page ]-----------


// Chang Photo
const mainImage_2 = document.getElementById("mainImage2");
const the_4_img_2 = document.querySelectorAll(".img_1_2");

if (mainImage_2) {
  the_4_img_2.forEach((img) => {
    img.addEventListener("click", () => {
      mainImage_2.src = img.src;
    });
  });
}
const mainImage = document.getElementById("mainImage");
const the_4_img = document.querySelectorAll(".img_1");

if (mainImage) {
  the_4_img.forEach((img) => {
    img.addEventListener("click", () => {
      mainImage.src = img.src;
    });
  });
}



// Start  back-ground Map

if (typeof L !== "undefined") {
  var map = L.map("map", {
    center: [39.8283, -98.5795], // مركز امريكا
    zoom: 4,
    zoomControl: false,
  });

  L.control
    .zoom({
      position: "topright",
    })
    .addTo(map);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 20,
    attribution: "© OpenStreetMap contributors",
  }).addTo(map);

  // 32 ولاية مع id
  var states = [
    { id: 1, name: "California", lat: 36.7783, lng: -119.4179 },
    { id: 2, name: "Texas", lat: 31.9686, lng: -99.9018 },
    { id: 3, name: "New York", lat: 40.7128, lng: -74.006 },
    { id: 4, name: "Florida", lat: 27.9944, lng: -81.7603 },
    { id: 5, name: "Illinois", lat: 40.6331, lng: -89.3985 },
    { id: 6, name: "Washington", lat: 47.7511, lng: -120.7401 },
    { id: 7, name: "Arizona", lat: 34.0489, lng: -111.0937 },
    { id: 8, name: "Colorado", lat: 39.5501, lng: -105.7821 },
    { id: 9, name: "Nevada", lat: 38.8026, lng: -116.4194 },
    { id: 10, name: "Oregon", lat: 43.8041, lng: -120.5542 },
    { id: 11, name: "Georgia", lat: 32.1656, lng: -82.9001 },
    { id: 12, name: "Michigan", lat: 44.1822, lng: -84.5068 },
    { id: 13, name: "North Carolina", lat: 35.7822, lng: -80.7936 },
    { id: 14, name: "New Jersey", lat: 40.0583, lng: -74.4057 },
    { id: 15, name: "Virginia", lat: 37.4316, lng: -78.6569 },
    { id: 16, name: "Massachusetts", lat: 42.4072, lng: -71.3824 },
    { id: 17, name: "Pennsylvania", lat: 41.2033, lng: -77.1945 },
    { id: 18, name: "Ohio", lat: 40.4173, lng: -82.9071 },
    { id: 19, name: "Indiana", lat: 40.2672, lng: -86.1349 },
    { id: 20, name: "Tennessee", lat: 35.5175, lng: -86.5804 },
    { id: 21, name: "Missouri", lat: 38.5739, lng: -92.6038 },
    { id: 22, name: "Maryland", lat: 39.0458, lng: -76.6413 },
    { id: 23, name: "Wisconsin", lat: 43.7844, lng: -88.7879 },
    { id: 24, name: "Minnesota", lat: 46.7296, lng: -94.6859 },
    { id: 25, name: "South Carolina", lat: 33.8361, lng: -81.1637 },
    { id: 26, name: "Alabama", lat: 32.3182, lng: -86.9023 },
    { id: 27, name: "Kentucky", lat: 37.8393, lng: -84.27 },
    { id: 28, name: "Oklahoma", lat: 35.0078, lng: -97.0929 },
    { id: 29, name: "Iowa", lat: 42.0329, lng: -93.5812 },
    { id: 30, name: "Arkansas", lat: 34.9697, lng: -92.3731 },
    { id: 31, name: "Louisiana", lat: 30.9843, lng: -91.9623 },
    { id: 32, name: "Mississippi", lat: 32.3547, lng: -89.3985 },
  ];

  var customIcon = L.divIcon({
    html: `
      <h4 class='text-[10px] w-[80px] left-[-15px] relative duration-200 hover:scale-110'>Best House</h4>
      <i class="fa-solid fa-location-dot fa-icon text-[30px] duration-200 hover:scale-110 text-red-500"></i>
    `,
    iconSize: [35, 35],
    className: "myCustomIcon",
  });

  var markers = {};

  states.forEach((state) => {
    var marker = L.marker([state.lat, state.lng], { icon: customIcon })
      .addTo(map)
      .bindPopup(`<b>${state.name}</b>`);

    markers[state.id] = marker;
  });

  const params = new URLSearchParams(window.location.search);
  const itemId = parseInt(params.get("item")); 

  if (itemId && markers[itemId]) {
    map.flyTo(markers[itemId].getLatLng(), 8);
    markers[itemId].openPopup();
  }
}

// ---- Start url For Data-show -----

const btn_a = document.querySelectorAll(".to_item_page");
btn_a.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const datashow = btn.getAttribute("data-show");
    window.open(`single_item.html?item=${datashow}`, "_blank");
  });
});

// check for url to remove hidden from the true item 

window.addEventListener("load", () => {
  const params = new URLSearchParams(window.location.search);
  const itemvalue = params.get("item");

  const all_left_items = document.querySelectorAll(".left_content_item");
  all_left_items.forEach((item) => {
    item.classList.add("hidden");
    const item_att = item.getAttribute("item-show");

    if (itemvalue === item_att) {
      item.classList.remove("hidden");
    }
  });
});

// ---------- [ End full map page ]-----------


// ---------- [ Start Details Page ]-----------



// Start  switch big img

const one_items = document.querySelectorAll(".one_items")

one_items.forEach((item)=>{

  const big_Img_details = item.querySelector(".big_img_details");
const small_img_details = item.querySelectorAll(".small_img_details");


small_img_details.forEach((img) => {
  img.addEventListener("click", () => {
big_Img_details.style.cssText="opacity:0;transition:0.1s"
setTimeout(() => {
  big_Img_details.src = img.src
big_Img_details.style.cssText="opacity:1;transition:0.3s"
}, 300);

  });
})})


// start  Switch useing  nav btn 

const nav_links_details = document.querySelectorAll(".nav_links_details")

nav_links_details.forEach((link)=>{
  link.addEventListener("click",()=>{

    const data_num_link = link.getAttribute("data-num")

one_items.forEach((item)=>{

  item.classList.add("hidden");

 const  item_att = item.getAttribute('data-num')
if ( item_att === data_num_link){
  item.classList.remove("hidden")
}
})

  })
})



// Check for  url to remove hidden from true item

if (document.title === "Details Item") {
  window.addEventListener("load", () => {

    const parms = new URLSearchParams(window.location.search);
    const value_url = parms.get("value");
     
    const item_value_1 = document.querySelectorAll(".item_value_1");

    item_value_1.forEach((item) => { 
      const att_item_value = item.getAttribute("data-value");
      item.classList.add("hidden")
      
      if (att_item_value === value_url) {
            item.classList.remove("hidden")
            const one_items_chiled = item.querySelectorAll(".item_value_1 .one_items")
            one_items_chiled.forEach((item)=>{
              item.classList.add("hidden")
if(item.getAttribute("data-num")==="1"){
  item.classList.remove("hidden")
}
            })
 } 

    }); 
  }); 
} 




//  animation load 

  window.addEventListener("load", () => {

const loader = document.getElementById("loader")

if(loader){
  
    setTimeout(() => {
      loader.style.display = "none";
      document.getElementById("content").classList.remove("hidden");
    }, 1500);

  }});
// ---------- [ End Details Page ]-----------
