import React from "react";
import './Form.css';

const AddBookForm = () => {
    return (
        <>
            <div className="myform">
                <form action="/Book" method="post">

                    <div>
                        <label htmlFor="title">Title:</label>
                        <input type="text" id="title" name="title" /><br />
                        <label htmlFor="title">Author:</label>
                        <input type="text" id="author" name="author" /><br />
                        <label htmlFor="title">Genre:</label>
                        <input type="text" id="genre" name="genre" /><br />
                        <label htmlFor="title">Price:</label>
                        <input type="number" id="price" name="price" /><br />
                        <label htmlFor="title">Pub.Date:</label>
                        <input type="text" id="publication_date" name="publication_date" /><br />
                        <button type="submit">Add Book</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default AddBookForm;