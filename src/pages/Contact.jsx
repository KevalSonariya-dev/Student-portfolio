import { useState } from "react";

function Contact() {

    const [message,setMessage]=useState("");

    const [showInfo,setShowInfo]=useState(false);

    return(

        <div>

            <h1>Contact Me</h1>

            <input

                type="text"

                placeholder="Enter message"

                value={message}

                onChange={(e)=>setMessage(e.target.value)}

            />

            <p>

                Message :

                {message}

            </p>

            <p>

                Characters :

                {message.length}

            </p>

            <button

                onClick={()=>setShowInfo(!showInfo)}

            >

                Toggle Info

            </button>

            {

                showInfo &&

                <p>

                    Thank you for visiting my portfolio.

                </p>

            }

        </div>

    );

}

export default Contact;