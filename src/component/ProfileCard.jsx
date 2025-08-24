import { useState } from "react";
import BtnComponent from "./BtnComponent";

const ProfileCard = () => {
    const styles = {
        profile: {
            padding: "2rem",
            borderRadius: "12px",
            textAlign: "center"
        },

        img: {
            width: "300px",
            borderRadius: "50px"

        }
    }

    const Person = {
        fullName: "Victor Chukwunonye",
        bio: "Student of software development, passionate about full-stack.",
        imgSrc: "data:image/jpeg;base64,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",
        profession: "Future Full-Stack Developer"

    };

    const [showDetails, setShowDetails] = useState(false);

    const toggleDetails = () => {
        setShowDetails(!showDetails);
    }

    return (
        <>
            {showDetails && (
                <div style={styles.profile} >
                    <img style={styles.img} src={Person.imgSrc} alt="" />
                    <h2>Name: {Person.fullName}</h2>
                    <h3>Bio: {Person.bio}</h3>
                    <h3>Profession: {Person.profession}</h3>
                </div>
            )}
            <div style={{ textAlign: "center"}}>
                {showDetails 
                ? (<BtnComponent btnFunc={toggleDetails}>Hide</BtnComponent>) 
                : (<BtnComponent btnFunc={toggleDetails}>Show</BtnComponent>)}
            </div>
        </>

    )
}

export default ProfileCard