import Icons from "../Components/Icons"
import "./HeaderStyle.css"
const Header =()=> {
    return(
        <header>
            <div className="App_Name_Logo">
                <i className="fab fa-whatsapp" style={{color: 'green', fontSize: "27px" }}></i>
                <h3 className='App_Name'>Whatsapp</h3>
            </div>
            <div className='Header_Icons'>
                <Icons class="fas fa-window-minimize" />
                <Icons class="far fa-window-restore"/>
                <Icons class="fas fa-times"/>
            </div>
        </header>
    )
}
export default Header