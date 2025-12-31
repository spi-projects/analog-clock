setInterval(() => {
    let date = new Date();
    let hh = date.getHours() ;
    let mm = date.getMinutes() ;
    let ss = date.getSeconds() ;

    let hour_rotation = 30*hh + mm/2 ;
    let minute_rotation = 6*mm ;
    let second_rotation = 6*ss ;
    document.getElementById("hour").style.transform = `translateY(-50%) rotate(${hour_rotation}deg)` ;
    document.getElementById("minute").style.transform = `translateY(-50%) rotate(${minute_rotation}deg)` ;
    document.getElementById("second").style.transform = `translateY(-50%) rotate(${second_rotation}deg)` ;
} , 1000) ;