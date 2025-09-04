import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";
import MicroModal from "micromodal";

dayjs.extend(utc);
dayjs.extend(timezone);

const container = document.querySelector(".container");
const timezoneEl = document.querySelector(".timezone");
const timeEl = document.querySelector(".time");
const dateEl = document.querySelector(".date");
const editBtn = document.querySelector(".edit-btn");
const applyBtn = document.querySelector(".apply");
const timezoneDropdown = document.getElementById("timezone-dropdown");
const timezoneDefault = dayjs.tz.guess();

let clockInterval;
function setValuesDom(timezone = timezoneDefault) {
    
    // if(timezone === undefined || timezone === "") return; This is alternative instead || symbol on line 43 (My way for doing it)
    if(clockInterval) clearInterval(clockInterval);

    function update() {
        const time = dayjs().tz(timezone).format("HH:mm:ss");
        const date = dayjs().tz(timezone).format("ddd, DD MMM, YYYY");

        timezoneEl.textContent = timezone;
        timeEl.textContent = time;
        dateEl.textContent = date;
    }

    update();

    clockInterval = setInterval(update, 1000);
}

editBtn.addEventListener("click", (e) => {
    MicroModal.show('modal-1');
});

applyBtn.addEventListener("click", (e) => {
    const selectedtimezone = timezoneDropdown.value || timezoneDefault;
    setValuesDom(selectedtimezone);
});

document.addEventListener("DOMContentLoaded", function() {
    const timezones = Intl.supportedValuesOf('timeZone');
    timezones.forEach((timezone) => {
        const option = document.createElement("option");
        option.value = timezone;
        option.textContent = timezone;
        timezoneDropdown.appendChild(option);
    });
    setValuesDom();
    MicroModal.init({ disableScroll: true });
});
    