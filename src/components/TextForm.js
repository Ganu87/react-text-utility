import React, { useState } from 'react'

export default function TextForm(props) {

    const [text, setText] = useState("");

    const handleUpperCase = () => {
        setText(text.toLocaleUpperCase())
    };
    const handleLowerCase = () => {
        setText(text.toLocaleLowerCase());
    };

    const handleRemoveSpaces = () => {
        let newText = text.replace(/\s+/g, " ").trim();
        setText(newText);
    };

    const handleChange=(event)=>{
        setText(event.target.value)
    }
    const wordCount = text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
    const charCount = text.length;

    return (
        <div className="container mt-4">
            <h2>{props.heading}</h2>
            <div className="mb-3">
                <textarea
                    className="form-control"
                    value={text}
                    onChange={handleChange}
                    rows="8"
                ></textarea>
            </div>
            <button className="btn btn-primary me-2" onClick={handleUpperCase}>
                Convert to Upper Text
            </button>
            <button className="btn btn-secondary me-2" onClick={handleRemoveSpaces}>
                Remove Spaces
            </button>
            <button className="btn btn-success" onClick={handleLowerCase}>
                Convert to Lower Text
            </button>

            <div className="mt-3">
                <h5>Text Summary</h5>
                <p>
                    Words: <b>{wordCount}</b> | Characters: <b>{charCount}</b>
                </p>
            </div>
        </div>
    )
}
