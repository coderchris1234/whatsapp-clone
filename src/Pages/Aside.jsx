 import Icons from "../Components/Icons"
 import "./AsideStyle.css"
const Aside =()=> {
    return(
        <div className="Aside_Container">
            <div className="Aside_Upper_Icons">
                <Icons class="fas fa-bars"/>
                <Icons class="far fa-comment"/>
                <span style={{display: "inline",
                    position: "absolute",
                    top: "99px",
                    left: "15px",
                    fontSize: "13px",
                    backgroundColor: "green",
                    borderRadius: "50px"
                }}>30</span>
                <Icons class="fa-solid fa-phone"/>
                <Icons class="far fa-clock"/>
                <Icons  class="fa-brands fa-meta"/>

            </div>
            <div className="Aside_Lower_Icons">
                <Icons class="far fa-star"/>
                <Icons class="fas fa-archive"/>
                <Icons class="fas fa-cog"/>
                <div className="Profile_Image">
                    <img src="https://media.licdn.com/dms/image/v2/D4D03AQEr9kLmlxSmKA/profile-displayphoto-shrink_100_100/B4DZdGwlanGUAU-/0/1749238831317?e=1757548800&v=beta&t=6pR9OFaOTGJjxu_JR2i97bTbJDzxDBLqoZOloGxd1ZE" alt="" />
                </div>
            </div>
        </div>
    )
}
export default Aside