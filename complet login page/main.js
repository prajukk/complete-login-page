const firebaseConfig = {
    apiKey: "AIzaSyDSu_rxeccY25X3eTV05SuUIFWgYqsLXfU",
    authDomain: "trial1-71040.firebaseapp.com",
    databaseURL: "https://trial1-71040-default-rtdb.firebaseio.com",
    projectId: "trial1-71040",
    storageBucket: "trial1-71040.appspot.com",
    messagingSenderId: "98260703835",
    appId: "1:98260703835:web:1e82dcad548b61543b3d7e",
    measurementId: "G-N3K59CYG8G"
};
firebase.initializeApp(firebaseConfig);

const database = firebase.database();

function save() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var username = document.getElementById("username").value;
    var favorite_food = document.getElementById("favorite_food").value;

    database.ref("user/" + username).set({
        email: email,
        password: password,
        username: username,
        favorite_food: favorite_food,
    });
    alert("Data saved in the database");
}

function update() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var username = document.getElementById("username").value;

    var updates = {
        email: email,
        password: password
    };

    database.ref("user/" + username).update(updates);
    alert("Data has been updated");
}

function get() {
    var username = document.getElementById("username").value;
    var user_ref = database.ref("users/" + username)
    user_ref.on('value', function(
        snapshort) {
        var data = snapshort.val()
        alert(data.email)
        alert(data.password)
        alert(Number(data.email) + Number(password))
    })
}

function remove() {
    var username = document.getElementById("username").value;
    database.ref("users/" + username).remove()
    alert("deleted that slot")
}