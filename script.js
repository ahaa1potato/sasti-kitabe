// Books available in the library
var books = [
    {id: 1, title: "Dead Girls Don't Talk", author: "Sandra J. Paul", genre: "Thriller", rating: 5, description: "Two friends, death, dual sides"},
    {id: 2, title: "How To Kill Men And Get Away With It", author: "Katy Brent", genre: "Thriller", rating: 5, description: "Influencer becomes a vigilante killer."},
    {id: 3, title: "The Silent Patient", author: "Alex Michaelides", genre: "Thriller", rating: 4, description: "A mystery story full of surprises."},
    {id: 4, title: "21 Days Of Fear", author: "Hervé Commère", genre: "Thriller", rating: 5, description: "Saving a missing sister in 21 days."},
    {id: 5, title: "Haunting Adeline", author: "H. D. Carlton", genre: "Dark Romance", rating: 4, description: "Vigilante hacker obsessively stalks author."},
    {id: 6, title: "Before The Coffee Gets Cold", author: "Toshikazu Kawaguchi", genre: "fantasy", rating: 4, description: " Café time travel ends quickly."},
];
// Show books on the page
function showBooks() {
    var searchText = document.getElementById("search").value.toLowerCase();
    var selectedGenre = document.getElementById("genre").value;
    var bookList = document.getElementById("bookList");
    var issueBook = document.getElementById("issueBook");
    bookList.innerHTML = "";
    issueBook.innerHTML = "";

    for (var i = 0; i < books.length; i++) {
        var book = books[i];
        var titleMatch = book.title.toLowerCase().includes(searchText);
        var authorMatch = book.author.toLowerCase().includes(searchText);
        var genreMatch = selectedGenre == "All" || book.genre == selectedGenre;

        if ((titleMatch || authorMatch) && genreMatch) {
            bookList.innerHTML += '<div class="book"><h3>' + book.title + '</h3>' +
                '<p>Author: ' + book.author + '</p><p>Genre: ' + book.genre + '</p>' +
                '<button onclick="showDetails(' + book.id + ')">View Details</button></div>';
        }

        var option = document.createElement("option");
        option.value = book.id;
        option.text = book.title;
        issueBook.add(option);
    }
    if (bookList.innerHTML == "") bookList.innerHTML = "No books found.";
}

// Show book details and star rating
function showDetails(id) {
    for (var i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            document.getElementById("bookDetails").innerHTML =
                "<b>" + books[i].title + "</b><br>Author: " + books[i].author +
                "<br>Genre: " + books[i].genre + "<br>" + books[i].description;
            document.getElementById("bookRating").innerHTML =
                "Rating: " + "★".repeat(books[i].rating);
        }
    }
}

// Load issued books from localStorage
var issuedBooks = JSON.parse(localStorage.getItem("myBooks")) || [];

function saveBooks() {
    localStorage.setItem("myBooks", JSON.stringify(issuedBooks));
}

// Issue a book
 document.getElementById("issueForm").addEventListener("submit", function(event) {
    event.preventDefault();
    var bookId = document.getElementById("issueBook").value;
    var issueDate = document.getElementById("issueDate").value;
    var dueDate = document.getElementById("dueDate").value;

    if (dueDate < issueDate) {
        document.getElementById("message").innerHTML = "Due date cannot be before issue date.";
        return;
    }

    var alreadyIssued = false;
    for (var i = 0; i < issuedBooks.length; i++) {
        if (issuedBooks[i].bookId == bookId) alreadyIssued = true;
    }
    if (alreadyIssued) {
        document.getElementById("message").innerHTML = "This book is already issued.";
        return;
    }

    issuedBooks.push({bookId: bookId, issueDate: issueDate, dueDate: dueDate});
    saveBooks();
    showMyBooks();
    document.getElementById("message").innerHTML = "Book issued successfully!";
});

// Display issued books
function showMyBooks() {
    var myBookList = document.getElementById("myBookList");
    if (issuedBooks.length == 0) {
        myBookList.innerHTML = "No books issued yet.";
        return;
    }
    myBookList.innerHTML = "";
    for (var i = 0; i < issuedBooks.length; i++) {
        var item = issuedBooks[i];
        var bookName = "Book";
        for (var j = 0; j < books.length; j++) {
            if (books[j].id == item.bookId) bookName = books[j].title;
        }
        myBookList.innerHTML += '<div class="book"><b>' + bookName + '</b><br>' +
            'Issue Date: ' + item.issueDate + '<br>Due Date: ' + item.dueDate + '<br>' +
            '<button onclick="returnBook(' + i + ')">Return Book</button></div>';
    }
}

// Return a book
function returnBook(index) {
    issuedBooks.splice(index, 1);
    saveBooks();
    showMyBooks();
}

// Calculate late fine: Rs. 5 per day
function calculateFine() {
    var dueDate = document.getElementById("fineDue").value;
    var returnDate = document.getElementById("returnDate").value;
    if (dueDate == "" || returnDate == "") {
        document.getElementById("fineResult").innerHTML = "Please select both dates.";
        return;
    }
    var due = new Date(dueDate);
    var returned = new Date(returnDate);
    var difference = Math.floor((returned - due) / (1000 * 60 * 60 * 24));
    if (difference < 0) difference = 0;
    var fine = difference * 5;
    document.getElementById("fineResult").innerHTML =
        "Late Days: " + difference + " | Fine: ₹" + fine;
}

// Search and genre filter
document.getElementById("search").addEventListener("input", showBooks);
document.getElementById("genre").addEventListener("change", showBooks);

// Set today's date as the issue date
var today = new Date().toISOString().split("T")[0];
document.getElementById("issueDate").value = today;

// Show books when page opens
showBooks();
showMyBooks();