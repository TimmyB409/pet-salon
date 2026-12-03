let salon = {
    name: "Evens' Luxury Pet Spa",
    hours: "8:00 am - 8:00 pm",
    address: "321 2nd St, San Diego, CA 12345",
    phone: "185-556-5555"
}

let aboutUs = document.createElement("p");

aboutUs.innerHTML = "Welcome to " + salon.name + "! We are located at " + salon.address + ". Our operations are from " + salon.hours + ". You can contact us at " + salon.phone + "."

document.querySelector("body").append(aboutUs)