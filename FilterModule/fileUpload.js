function Upload(callback) {
    const upload = document.querySelector('#file');
    const img = document.querySelector('.image');

    upload.addEventListener('change', (e) => {
        const file = upload.files[0];
        if (!file) return;

        const url = URL.createObjectURL(file);
        img.src = url;
        if (callback) callback(true, url);
    });
}

export default Upload;
