function goTo(url) {
    fetch(url)
        .then(response => response.text())
        .then(data => {
            const win = window.open('', '_blank');
            win.document.write(data);
            win.document.close();
        })
        .catch(error => console.error(error));
}
