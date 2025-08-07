import Icons from "../Components/Icons";
import "./MessagesStyle.css";
const Message = () => {
  return (
    <div className="Message_Container">
      <div className="Message_Center">
        <Icons
          class="fab fa-whatsapp fa-5x"
          style="color: #25D366; background-color: transparent;"
        />
        <h2>Whatsapp for Windows</h2>
        <p>
          Send and receive messages without keeping your phone online. Use
          Whatsapp on up to 4 linked devices and 1 phone at the same time
        </p>
      </div>
      <p><Icons class="fas fa-lock" style="background-color: transparent;" />End-to end encrypted</p>
    </div>
  );
};
export default Message;
