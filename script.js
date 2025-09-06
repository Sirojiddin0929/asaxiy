const API_URL = "https://library.softly.uz/api/app/books?size=20&page=1&order=DESC"
const booksContainer = document.getElementById("books")
fetch(API_URL)
      .then(response => response.json())
      .then(data => {
        console.log("API dan kelgan ma'lumot:", data)

        const books = data.items
        books.forEach(book => {
          const card = document.createElement("div")
          card.classList.add("book-card")

          card.innerHTML = `
            <img src="${book.image}" alt="${book.name}">
            <div class="book-title">${book.name}</div>
            <div class="book-description">${book.description ? book.description : "Tavsif mavjud emas"}</div>
            <div class="book-footer">
              <div class="book-price">Narx: tez orada</div>
              <button class="btn"><i class="fa-solid fa-cart-shopping"></i> Savatga</button>
            </div>
          `

          booksContainer.appendChild(card)
        })
      })
      .catch(error => {
        console.error("Xatolik yuz berdi:", error)
      })