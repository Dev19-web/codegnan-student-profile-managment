 // Access camera
        navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            document.getElementById("camera").srcObject = stream;
        })
        .catch(error => {
            console.error("Camera not found", error);
        });