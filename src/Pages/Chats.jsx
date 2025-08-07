import Memebers from "../Components/Members";
import "./ChatStyle.css";
const Chat = () => {
  return (
    <div className="chat_Container">
      <div className="Chat_Header">
        <h3>Chats</h3>
        <div className="Chat_Icons_Header">
          <i class="far fa-message"></i>
          <i class="fas fa-sort-amount-down"></i>
        </div>
      </div>
      <div className="Chat_Header_Search_Container">
        <i style={{marginLeft: "5px"}} class="fas fa-search"></i>
        <input type="text" placeholder="Search or start a new chat" />
      </div>
      <div>
      <Memebers />
      </div>
    </div>
  );
};
export default Chat;
