import { useState } from "react";
import starIcon from "./assets/icon-star.svg";
import thankYouPicture from "./assets/illustration-thank-you.svg";
import "./App.css";

function App() {
    const [isActive, setIsActive] = useState(true);
    const [selected, setSelected] = useState(null);

    return (
        <>
            <main>
                <div className={`screen ${isActive ? "" : "notActive"}`}>
                    <div className="star-icon">
                        <span>
                            <img src={starIcon} alt="starIcon" />
                        </span>
                    </div>
                    <div className="info">
                        <h1>How did we do?</h1>
                        <p>
                            Please let us know how we did with your support
                            request. All feedback is appreciated to help us
                            improve our offering!
                        </p>
                    </div>

                    <form
                        onSubmit={(e) => {
                            if (!selected) {
                                alert("Choose rate");
                                return;
                            }
                            e.preventDefault();
                            setIsActive(!isActive);
                        }}
                        noValidate
                    >
                        <div className="rating-group">
                            {[1, 2, 3, 4, 5].map((item) => {
                                return (
                                    <>
                                        <input
                                            type="radio"
                                            name="rating"
                                            value={item}
                                            id={`star${item}`}
                                            onChange={(e: any) =>
                                                setSelected(e.target.value)
                                            }
                                        />
                                        <label htmlFor={`star${item}`}>
                                            {item}
                                        </label>
                                    </>
                                );
                            })}
                        </div>
                        <button className="submit-btn" type="submit">
                            Submit
                        </button>
                    </form>
                </div>
                <div className={`screen ${isActive ? "notActive" : ""}`}>
                    <div className="block">
                        <img src={thankYouPicture} alt="thankYouPicture" />
                        <div className="selectedRate">
                            You selected {selected} out of 5
                        </div>
                    </div>
                    <div className="info">
                        <h1>Thank you!</h1>
                        <p>
                            We appreciate you taking the time to give a rating.
                            If you ever need more support, don’t hesitate to get
                            in touch!
                        </p>
                    </div>
                </div>
            </main>
            <footer className="attribution">
                Challenge by{" "}
                <a
                    href="https://www.frontendmentor.io?ref=challenge"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Frontend Mentor
                </a>
                . Coded by{" "}
                <a
                    href="https://github.com/ShamardinaEM"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ShamardinaEM
                </a>
                .
            </footer>
        </>
    );
}

export default App;
