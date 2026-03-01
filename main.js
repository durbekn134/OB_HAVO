let card = document.querySelector('.card')
let form = document.querySelector('form') 
let temperature = document.querySelector('.temperature') 

let cityName = document.querySelector('.cityName')
let img = document.querySelector('.img')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const url = `https://weatherapi-com.p.rapidapi.com/current.json?q=${form[0].value}` 
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'b393414197msh066fe0b49e3d230p1bcbd4jsn33024f27f83a',
            'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
        }
    }

    fetch(url, options)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            cityName.textContent = data.location.name
            temperature.textContent = data.current.temp_c + ' C' 
            img.src = data.current.condition.icon
        })
})