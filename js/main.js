var rowData = document.querySelector('#rowData');
var fullName = document.querySelector('#fullName');
var phoneNumber = document.querySelector('#phoneNumber');
var emailAddress = document.querySelector('#emailAddress');
var address = document.querySelector('#address');
var group = document.querySelector('#group');
var isFavorite = document.querySelector('#isFavorite');
var isEmergency = document.querySelector('#isEmergency');
var saveContactBtn = document.querySelector('#saveContactBtn');
var addContactModal = document.querySelector('#addContactModal');
var favoritesList = document.querySelector('#favoritesList');
var emergencyList = document.querySelector('.emergency-list');
var totalContacts = document.getElementById('totalContacts');
var favoritesCount = document.getElementById('favoritesCount');
var tagFamily = document.querySelector('.tag.family');
console.log

// navbar add button
var addContactBtn = document.querySelector('#addContactBtn');

// modal label
var addContactModalLabel = document.querySelector('#addContactModalLabel');

// Modal
var modalAction = bootstrap.Modal.getOrCreateInstance(addContactModal);



// Array Of All Contact
var allContact = [];
if (localStorage.getItem('allContact') !== null) {
    allContact = JSON.parse(localStorage.getItem('allContact'))

}

var allFavorite = [];

saveContactBtn.addEventListener('click', saveContact);

// After validations Colse Modal
function closeModal() {
    modalAction.hide()
    fullName.value = '';
    phoneNumber.value = '';
    emailAddress.value = '';
    address.value = '';
    group.value = '';
    fullNameErorr.classList.add('d-none');
    phoneNumberErorr.classList.add('d-none');
}

// Open Modal For Edit
function openModal() {
    modalAction.show()
}

// Save Contact Added Or Updat
currentIndex = null;
function saveContact() {
    if (!allValidationAdd()) return;

    if (currentIndex === null) {
        addContact();
    } else {
        updateContact();
    }
}


// Lable Modal For Add
function lableModalAdd() {
    currentIndex = null
    addContactModalLabel.innerHTML = 'Add New Contact';

    fullName.value = '';
    phoneNumber.value = '';
    emailAddress.value = '';
    address.value = '';
    group.value = '';
    fullNameErorr.classList.add('d-none');
    phoneNumberErorr.classList.add('d-none');
}

// navbar btn Add Contact 
addContactBtn.addEventListener('click', lableModalAdd)


// Add Contact
function addContact() {

    if (allValidationAdd()) {
        var contactObject = {
            name: fullName.value,
            phone: phoneNumber.value,
            email: emailAddress.value,
            address: address.value,
            group: group.value,
            isFavorite: false,
            isEmergency: false
        }

        allContact.push(contactObject)
        localStorage.setItem('allContact', JSON.stringify(allContact))
        displayContact()
        addSuccess()
        closeModal()
    }

}

//  Style 
function styleGroubValue() {
    var groupSpan = Boolean(allContact.group)
    if (groupSpan && groupSpan == 'family') {
        tagFamily.style.cssText = `
        background-color: #dbeafe;
        color: #1447e6;
        `
    } else if (allContact.group == 'friends') {
        tagFamily.style.cssText = `
        background-color: ;
        color: ;
        `
    } else if (allContact.group == 'work') {
        tagFamily.style.cssText = `
        background-color: ;
        color: ;
        `
    } else if (allContact.group == 'school') {
        tagFamily.style.cssText = `
        background-color: ;
        color: ;
        `
    }
}

// Display
function displayContact() {
    var cartona = '';

    for (var i = 0; i < allContact.length; i++) {

        var isFav = Boolean(allContact[i].isFavorite);
        var isEmg = Boolean(allContact[i].isEmergency);
        var isEmail = Boolean(allContact[i].email);
        var isAddress = Boolean(allContact[i].address);
        var isGroup = Boolean(allContact[i].group);
        var parts = allContact[i].name.trim().split(/\s+/);
        var initials = parts[0][0].toUpperCase() + (parts[1] ? parts[1][0].toUpperCase() : '');
        cartona += `
                        <div class="col-lg-6 d-flex">
                    <div class="contact-card">
                    <div class="p-3">
                        <div class="contact-header">
                        <div class="contact-avatar bg-primary ${isFav ? 'favorite' : ''} ${isEmg ? 'emergency' : ''}">
                        ${initials}
                        </div>
                        <div class="contact-info">
                            <h4>${allContact[i].name}</h4>
                        </div>
                        </div>
                        <div class="contact-details">
                        <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${allContact[i].phone}</span>
                        </div>
                        <div class="contact-detail email ${isEmail ? '' : 'd-none'}">
                            <i class="fas fa-envelope"></i>
                            <span>${allContact[i].email}</span>
                        </div>
                        <div class="contact-detail address ${isAddress ? '' : 'd-none'}">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${allContact[i].address}</span>
                        </div>
                        </div>
                        <div class="contact-tags">
                        <span class="tag family ${isGroup ? '' : 'd-none'}">${allContact[i].group}</span>
                        <span class="tag emergency ${isEmg ? '' : 'd-none'}">
                            <i class="fa-solid fa-heart-pulse"></i> Emergency
                        </span>
                        </div>
                    </div>

                    <div class="contact-actions">
                        <div class="d-flex gap-2">
                        <button class="contact-action call" title="Call">
                            <i class="fas fa-phone"></i>
                        </button>
                        <button class="contact-action email" title="Email">
                            <i class="fas fa-envelope"></i>
                        </button>
                        </div>
                        <div class="d-flex gap-2 right-icons">
                        <button onclick="favoriteActive(${i})" class="contact-action favorite ${isFav ? 'active' : ''}" title="Favorite">
                            <i class="fas fa-star ${isFav ? '' : 'd-none'}"></i>
                            <i class="fa-regular fa-star ${isFav ? 'd-none' : ''}"></i>
                        </button>
                        <button onclick="emergencyActive(${i})" class="contact-action emergency ${isEmg ? 'active' : ''}" title="Emergency">
                            <i class="fa-solid fa-heart-pulse ${isEmg ? '' : 'd-none'}"></i>
                            <i class="fa-regular fa-heart ${isEmg ? 'd-none' : ''}"></i>
                        </button>
                        <button onclick="editContact(${i})" class="contact-action edit" title="Edit">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                        </div>
                    </div>
                    </div>

                </div> 
        `
    }
    styleGroubValue()
    rowData.innerHTML = cartona;
    totalContacts.innerHTML = allContact.length;
    favoritesCount.innerHTML = allFavorite.length;


}
displayContact()



// validation
var fullNameErorr = document.querySelector('#fullNameErorr');
var phoneNumberErorr = document.querySelector('#phoneNumberErorr');

// validate Name
function validateFullName() {
    var fullNameRegex = /^[a-z]{2}[a-z ]{0,48}$/i;
    return fullNameRegex.test(fullName.value);
}

fullName.addEventListener('keyup', onKeyupName)
function onKeyupName() {
    if (!validateFullName()) {
        fullNameErorr.classList.remove('d-none')
    } else {
        fullNameErorr.classList.add('d-none')

    }
}

// Validate Pohne Number
function validatePohneNumber() {
    var phoneNumberRegex = /^01[0125][0-9]{8}$/;
    return phoneNumberRegex.test(phoneNumber.value);
}

phoneNumber.addEventListener('keyup', onKeyupPhone)
function onKeyupPhone() {
    if (!validatePohneNumber()) {
        phoneNumberErorr.classList.remove('d-none')
    } else {
        phoneNumberErorr.classList.add('d-none')

    }
}

// All validation
function allValidationAdd() {
    var checkValid = true;

    if (!validateFullName()) {
        fullNameErorr.classList.remove('d-none')
        checkValid = false;
    }

    if (!validatePohneNumber()) {
        phoneNumberErorr.classList.remove('d-none')
        checkValid = false;
    }
    return checkValid;
}




// Toggle Favorite and Emergency
function toggleContactFlag(index, key) {

    allContact[index][key] = !allContact[index][key]
    localStorage.setItem('allContact', JSON.stringify(allContact))
    localStorage.setItem('allFavorite', JSON.stringify(allFavorite))
    displayContact()
    renderFavorites()
    renderEmergency()
}
// Favorite Active
function favoriteActive(idx) {
    toggleContactFlag(idx, 'isFavorite');
}
// Render Favorites
renderFavorites()
function renderFavorites() {
    var cartona = '';

    for (var i = 0; i < allContact.length; i++) {

        if (allContact[i].isFavorite) {
            var cuntFavorite;
            cuntFavorite = i;
            console.log(cuntFavorite)
            var parts = allContact[i].name.trim().split(/\s+/);
            var initials = parts[0][0].toUpperCase() + (parts[1] ? parts[1][0].toUpperCase() : '');
            cartona += `
                        <div class="sidebar-contact-card favorite">
                    <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    ${initials}
                    </div>
                    <div class="sidebar-contact-info">
                    <h5>${allContact[i].name}</h5>
                    <p>${allContact[i].phone}</p>
                    </div>
                    <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                    </button>
                </div>
        `

        }
    }
    if (cartona === '') {
        cartona += `
                        <p class="sidebar-subtitle no-favorite-contacts p-3 text-center fw-bold">
                    No favorite contacts
                </p>`
    }
    favoritesList.innerHTML = cartona;

}

// Emergency Active
function emergencyActive(idx) {
    toggleContactFlag(idx, 'isEmergency');
}

// Render Emergency
renderEmergency()
function renderEmergency() {
    var cartona = '';

    for (var i = 0; i < allContact.length; i++) {

        if (allContact[i].isEmergency) {
            var parts = allContact[i].name.trim().split(/\s+/);
            var initials = parts[0][0].toUpperCase() + (parts[1] ? parts[1][0].toUpperCase() : '');
            cartona += `
                        <div class="sidebar-contact-card emergency">
                    <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    ${initials}
                    </div>
                    <div class="sidebar-contact-info">
                    <h5>${allContact[i].name}</h5>
                    <p>${allContact[i].phone}</p>
                    </div>
                    <button class="sidebar-call-btn emergency-call">
                    <i class="fas fa-phone"></i>
                    </button>
                </div>
        `
        }
    }
    if (cartona === '') {
        cartona += `
                        <p class="sidebar-subtitle no-emergency-contacts p-3 text-center fw-bold">
                    No emergency contacts
                </p>`
    }
    emergencyList.innerHTML = cartona;

}



// Edit Contact
function editContact(index) {
    openModal()
    var contact = allContact[index];
    addContactModalLabel.innerHTML = `Edit Contact`;
    currentIndex = index;

    fullName.value = contact.name;
    phoneNumber.value = contact.phone;
    emailAddress.value = contact.email;
    address.value = contact.address;
    group.value = contact.group;
}

// Update Contact
function updateContact() {
    var newValue = allContact[currentIndex];

    newValue.name = fullName.value
    newValue.phone = phoneNumber.value
    newValue.email = emailAddress.value
    newValue.address = address.value
    newValue.group = group.value

    localStorage.setItem('allContact', JSON.stringify(allContact))
    displayContact()
    updateSuccess()
    closeModal()

}


// Delete Contact
function deleteContact(index) {
    allContact.splice(index, 1);
    localStorage.setItem('allContact', JSON.stringify(allContact))
    displayContact();
    renderFavorites();
}

// Success
function addSuccess() {
    Swal.fire({
        position: "center-center",
        icon: "success",
        title: "Added!",
        html: `Contact has been added successfully.`,
        showConfirmButton: false,
        timer: 1500
    });
}

function updateSuccess() {
    Swal.fire({
        position: "center-center",
        icon: "success",
        title: "Updated!",
        html: `Contact has been updated successfully.`,
        showConfirmButton: false,
        timer: 1500
    });
}

function deleteSuccess() {
    Swal.fire({
        position: "center-center",
        icon: "success",
        title: "Deleted!",
        html: `Contact has been deleted.`,
        showConfirmButton: false,
        timer: 1500
    });
}


