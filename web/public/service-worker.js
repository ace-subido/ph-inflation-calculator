// Retire the old Create React App worker when existing installations check for updates.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting())
})

self.addEventListener("activate", (event) => {
  event.waitUntil(self.registration.unregister())
})
