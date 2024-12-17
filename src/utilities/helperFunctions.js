export const formatTime = (date) => {
    if (!date) return '07:30'; // Default time
    const formattedDate = new Date(date); // Ensure it's a valid Date object
    const hours = formattedDate.getHours();
    const minutes = formattedDate.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12; // Convert 24-hour format to 12-hour format
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes; // Add leading zero if needed
    return `${formattedHours}:${formattedMinutes}`;
  };

  // Function to determine AM or PM for the given date
 export const getAMPM = (date) => {
    if (!date) return 'AM'; // Default to AM if no date
    const formattedDate = new Date(date);
    return formattedDate.getHours() >= 12 ? 'PM' : 'AM';
  };