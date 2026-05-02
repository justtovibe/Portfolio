(function () {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var status = document.getElementById('contact-form-status');
    var btn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (status) status.textContent = '';
        btn.disabled = true;

        fetch(form.action, { method: 'POST', body: new FormData(form) })
            .then(function (r) {
                return r.json();
            })
            .then(function (data) {
                if (status) {
                    status.textContent = data.success ? 'Sent. Thanks!' : (data.message || 'Could not send.');
                }
                if (data.success) form.reset();
            })
            .catch(function () {
                if (status) status.textContent = 'Something went wrong.';
            })
            .finally(function () {
                btn.disabled = false;
            });
    });
})();
