function getDay(day, isLeap) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  const daysInMonth = [
    31,
    isLeap ? 29 : 28,
    31, 30, 31, 30,
    31, 31, 30, 31, 30, 31
  ];
  
  let monthIndex = 0;
  while (day > daysInMonth[monthIndex]) {
    day -= daysInMonth[monthIndex];
    monthIndex++;
  }
  
  return `${months[monthIndex]}, ${day}`;
}