const quotes = [
    {
        quote: "So many books, so little time.",
        author: "Frank Zappa"
    },
    {
        quote: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
        author: "Albert Einstein"
    },
    {
        quote: "A room without books is like a body without a soul.",
        author: "Marcus Tullius Cicero"
    },
    {
        quote: "You only live once, but if you do it right, once is enough.",
        author: "Mae West"
    },
    {
        quote: "In three words I can sum up everything I've learned about life: it goes on.",
        author: "Robert Frost"
    },
    {
        quote: "If you tell the truth, you don't have to remember anything.",
        author: "Mark Twain"
    },
    {
        quote: "Without music, life would be a mistake.",
        author: "Friedrich Nietzsche"
    },
    {
        quote: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
        author: "Dr. Seuss"
    }
];

const quoteText = document.querySelector("#quote");
const authorName = document.querySelector("#author");
const nextQuoteBtn = document.querySelector("#nextQuote");

nextQuoteBtn.addEventListener("click", ()=> {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    quoteText.textContent = `"${quotes[randomIndex].quote}"`;
    authorName.textContent = `— ${quotes[randomIndex].author}`;
}
);