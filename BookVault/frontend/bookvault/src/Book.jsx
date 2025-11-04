import React, { useEffect } from "react";

const Book = () => {

    async function data() {
        try {
            const response = await fetch('http://localhost:5000/');
            const jsonData = await response.json();

            return jsonData;
        } catch (error) {
            console.log("Error fetching data: " + error);
        }
    }

    const mydata = data().then((data) => data);
    console.log(mydata);

    useEffect(() => {
        data();
    }, []);

    return (
        <>
            <div>
                <h1>Book List</h1>

                {Object.values(mydata).forEach((book) => {
                    { console.log(book); }
                    <div key={book.id}>
                        <h2>Title: {book.title}</h2>
                        <p>Author: {book.author}</p>
                        <p>Genre: {book.genre}</p>
                        <p>Price: {book.price}</p>
                        <p>Publication Year: {book.publicationYear}</p>
                    </div>
                })}

            </div>
        </>
    );
}

export default Book;