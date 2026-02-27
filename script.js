document.addEventListener("DOMContentLoaded", loadBirthdays);

function addBirthday() {
    const nameInput = document.getElementById("name");
    const dateInput = document.getElementById("birthday");
    const name = nameInput.value.trim();
    const birthday = dateInput.value;

    if (!name || !birthday) {
        showFeedback("Please enter both a name and a date.", "error");
        return;
    }

    let birthdays = JSON.parse(localStorage.getItem("birthdays")) || [];
    birthdays.push({ 
        id: Date.now(), 
        name, 
        birthday 
    });

    localStorage.setItem("birthdays", JSON.stringify(birthdays));
    
    nameInput.value = "";
    dateInput.value = "";
    
    loadBirthdays();
    showFeedback("Birthday added successfully!", "success");
}

function deleteBirthday(id) {
    let birthdays = JSON.parse(localStorage.getItem("birthdays")) || [];
    birthdays = birthdays.filter(b => b.id !== id);
    localStorage.setItem("birthdays", JSON.stringify(birthdays));
    loadBirthdays();
}

function loadBirthdays() {
    const list = document.getElementById("birthdayList");
    list.innerHTML = "";

    let birthdays = JSON.parse(localStorage.getItem("birthdays")) || [];

    // Sort by chronological order (next upcoming)
    birthdays.sort((a, b) => {
        const dateA = new Date(a.birthday);
        const dateB = new Date(b.birthday);
        return (dateA.getMonth() * 100 + dateA.getDate()) - (dateB.getMonth() * 100 + dateB.getDate());
    });

    const today = new Date();
    const todayMonth = today.getMonth();
    const todayDate = today.getDate();

    birthdays.forEach((person) => {
        const birthDate = new Date(person.birthday);
        const birthMonth = birthDate.getMonth();
        const birthDay = birthDate.getDate();
        
        const isToday = birthMonth === todayMonth && birthDay === todayDate;

        const li = document.createElement("li");
        if (isToday) li.classList.add("today");

        const dateString = birthDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });

        li.innerHTML = `
            <div class="info">
                <span class="name">${person.name}</span>
                <span class="date">${dateString}</span>
            </div>
            <button class="delete-btn" onclick="deleteBirthday(${person.id})" aria-label="Delete">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
        `;

        list.appendChild(li);
        
        if (isToday) {
            console.log(`Birthday Alert: It's ${person.name}'s birthday today!`);
        }
    });

    if (birthdays.length === 0) {
        list.innerHTML = '<li style="background:transparent; border:none; justify-content:center; color: #64748b;">No birthdays added yet.</li>';
    }
}

function showFeedback(message, type) {
    // Basic console feedback for now, could be upgraded to toast
    console.log(`${type.toUpperCase()}: ${message}`);
}