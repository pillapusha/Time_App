cTime = document.querySelector('#cTime')
cDate = document.querySelector('#cDate')
cDay = document.querySelector('#cDay')

cDate.innerHTML = ''
cDay.innerHTML = ''

setInterval(() => {
    let hr, min, sec, status
    let dateObj = new Date()
    hr = dateObj.getHours()
    status = hr <= 12 ? "AM" : "PM"
    hr = hr % 12
    min = dateObj.getMinutes()
    sec = dateObj.getSeconds()
    hr = hr < 10 ? `0${hr}` : hr
    min = min < 10 ? `0${min}` : min
    sec = sec < 10 ? `0${sec}` : sec
    cTime.innerHTML = `${hr} : ${min} : ${sec} ${status}`
}, 1000)
let dateObj = new Date()
cDate.innerHTML = dateObj.toLocaleDateString()
const days = {
    0: 'Sunday',1: 'Monday',2: 'Tuesday',3: 'Wednesday',4: 'Thursday',5: 'Friday',6: 'Saturday'
}
cDay.innerHTML = days[dateObj.getDay()]