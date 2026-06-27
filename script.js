// ==========================
// Get Elements
// ==========================

const temperature = document.getElementById("temperature");
const unit = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

const emoji = document.getElementById("emoji");
const status = document.getElementById("status");

const progressFill = document.getElementById("progressFill");

// ==========================
// Convert Button
// ==========================

convertBtn.addEventListener("click", convertTemperature);

temperature.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        convertTemperature();

    }

});

// ==========================
// Convert Temperature
// ==========================

function convertTemperature(){

    const value = parseFloat(temperature.value);

    if(isNaN(value)){

        alert("Please enter a temperature.");

        return;

    }

    let celsius;
    let fahrenheit;
    let kelvin;

    switch(unit.value){

        case "celsius":

            celsius=value;
            fahrenheit=(value*9/5)+32;
            kelvin=value+273.15;

        break;

        case "fahrenheit":

            fahrenheit=value;
            celsius=(value-32)*5/9;
            kelvin=celsius+273.15;

        break;

        case "kelvin":

            kelvin=value;
            celsius=value-273.15;
            fahrenheit=(celsius*9/5)+32;

        break;

    }

    animateNumber(celsiusResult,celsius,"°C");

    animateNumber(fahrenheitResult,fahrenheit,"°F");

    animateNumber(kelvinResult,kelvin,"K");

    updateStatus(celsius);

    updateProgress(celsius);

}

// ==========================
// Number Animation
// ==========================

function animateNumber(element,end,symbol){

    let start=0;

    let duration=800;

    let startTime=null;

    function update(currentTime){

        if(!startTime){

            startTime=currentTime;

        }

        let progress=(currentTime-startTime)/duration;

        if(progress>1){

            progress=1;

        }

        let current=start+(end-start)*progress;

        element.innerHTML=current.toFixed(2)+" "+symbol;

        if(progress<1){

            requestAnimationFrame(update);

        }

    }

    requestAnimationFrame(update);

}

// ==========================
// Weather Status
// ==========================

function updateStatus(temp){

    if(temp<0){

        emoji.innerHTML="🥶";
        status.innerHTML="Freezing";

    }

    else if(temp<15){

        emoji.innerHTML="❄️";
        status.innerHTML="Cold";

    }

    else if(temp<28){

        emoji.innerHTML="😊";
        status.innerHTML="Pleasant";

    }

    else if(temp<40){

        emoji.innerHTML="☀️";
        status.innerHTML="Warm";

    }

    else{

        emoji.innerHTML="🔥";
        status.innerHTML="Very Hot";

    }

}

// ==========================
// Progress Bar
// ==========================

function updateProgress(temp){

    let percent=((temp+20)/80)*100;

    if(percent<0){

        percent=0;

    }

    if(percent>100){

        percent=100;

    }

    progressFill.style.width=percent+"%";

}

// ==========================
// Default Values
// ==========================

celsiusResult.innerHTML="--";
fahrenheitResult.innerHTML="--";
kelvinResult.innerHTML="--";

progressFill.style.width="0%";