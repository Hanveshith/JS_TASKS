function countdown(seconds) {   
        return new Promise((resolve, reject) => {
            if (typeof seconds !== "number" || isNaN(seconds) || seconds < 0) {
                reject("Invalid input: seconds must be a positive number");
                return;
            }
    
            function count() {
                console.log(seconds);
    
                if (seconds === 0) {
                    resolve("Countdown finished!");
                    return;
                }
    
                seconds--;
    
                setTimeout(count, 1000);
            }
            count();
        }); 
}


countdown(4).then(msg => console.log(msg))
    .catch(err => console.error("Caught Error:", err));