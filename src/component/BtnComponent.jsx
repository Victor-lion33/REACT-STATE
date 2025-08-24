import { useState } from "react"

const BtnComponent = ({ children, btnFunc }) => {
    const [isHovered, setIsHovered] = useState(false)

    const styles = {
        btn: {
            backgroundColor: isHovered ? "darkred" : "red",
            color: isHovered ? "white" : "black",
            cursor: "pointer",
            padding: "15px",
            borderRadius: "5px",
            textAlign: "center",
            border: "none",
            transition: "all 0.3s ease"
        }
    }
    return (
        <button style={styles.btn} onClick={btnFunc} onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}>{children}</button>
    )
}

export default BtnComponent