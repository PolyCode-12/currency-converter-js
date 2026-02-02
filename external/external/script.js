let selector = document.getElementById("country")

document.getElementById("button").addEventListener("click", changeCurrency)

function changeCurrency(){
    const xhr = new XMLHttpRequest();

    xhr.open("GET" , "https://open.er-api.com/v6/latest" , true);

    xhr.onload = function(){

        if (this.status === 200) {
        let response = JSON.parse(this.responseText);
        const j = `${selector.value}`
        const rate = response.rates[j]
        
        const currency2 = document.querySelector("#valyuta");
        
        const amount = document.getElementById("input-1").value;
        const result = amount*rate
        currency2.value = result;  
        
    }
}

  xhr.send()
}
