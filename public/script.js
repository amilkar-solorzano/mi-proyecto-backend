fetch('/api/saludo')
    .then(res => res.json())
    .then(data => {
        document.body.innerHTML += `<p>${data.mensaje}</p>`;
    });