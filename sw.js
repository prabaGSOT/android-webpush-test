
self.addEventListener("push", function(event) {

    let data = {
        title: "GSOT Notification",
        body: "Hello! Push notification received."
    };

    if (event.data) {

        try {
            data = {
                ...data,
                ...event.data.json()
            };

        } catch (e) {

            data.body = event.data.text();
        }
    }

    const options = {

        body: data.body,

        icon: "./icons/icon-192.png",

        badge: "./icons/icon-192.png",

        data: {
            url: data.url || "./"
        }
    };

    event.waitUntil(
        self.registration.showNotification(
            data.title,
            options
        )
    );
});


self.addEventListener("notificationclick", function(event) {

    event.notification.close();

    const targetUrl = new URL(
        event.notification.data.url || "./",
        self.registration.scope
    );

    if (targetUrl.origin !== self.location.origin) {
        return;
    }

    event.waitUntil(
        clients.matchAll({
            type: "window",
            includeUncontrolled: true
        }).then(function(clientList) {

            for (const client of clientList) {

                if (new URL(client.url).origin === targetUrl.origin) {

                    return client.navigate(targetUrl.href)
                        .then(() => client.focus());
                }
            }

            return clients.openWindow(targetUrl.href);
        })
    );

});
