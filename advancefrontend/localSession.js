// localStorage -> browser storage that last until we does not remove it
// manually, it uses the space provided to browser by system

// sessionStorage -> Browser storage that last for a session and gets wiped
// out automatically when session ends, this uses the space provided to out system

localStorage.clear() // clear whole stored object
localStorage.setItem(Key,value); // used for adding new key value pair
localStorage.getItem(key); // used for reading value corresponding to a key in s
// storage object
localStorage.removeItem(key); // removing a particular key from storage object