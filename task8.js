function task7(time){
    const hours = Math.floor(time / 60);
    // To calculate the number of hours
    const minutes = Math.floor(time % 60);
    // To calculate the number of minutes by remainder

   if (hours === 1 && minutes === 1){
    return hours + "hour, " + minutes + "minute";
   } else if (hours > 1 && minutes > 1){
    return hours + "hours," + minutes + "minutes";
   } else if (hours < 1 && minutes > 1){
    return hours + "hour," + minutes + "minutes";
   }
   }
console.log(task7());
module.export = { task8};