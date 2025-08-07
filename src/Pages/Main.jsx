import './Main.css'
import Aside from "./Aside"
import Header from "./Header"
import Chat from './Chats'
import Message from './Messages'

const Main =()=> {

    return(
        <div>
        <Header />
        <div className="Main_Container">
        <Aside />
        <Chat />
        <Message />
        </div>
        </div>
    )
}
export default Main