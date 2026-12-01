import { useContext  , useEffect , useState} from "react";
import { useNavigate } from "react-router-dom";
import  assets from "../assets/chat-app-assets/assets";
import { AuthContext } from "../../context/AuthContext";
import { ChatContext } from "../../context/ChatContext";

const Sidebar = () => {
  const {getUsers , users , selectedUser , setSelectedUser , unseenMessages , setUnseenMessages} = useContext(ChatContext);
  const {logout , onlineUsers} = useContext(AuthContext);
  const [input , setInput] = useState("");
  const navigate = useNavigate();
  const filteredUsers = input ? users.filter((user) =>user.fullName.toLowerCase().includes(input.toLowerCase())) : users;
   useEffect(() => {
    getUsers();
   } , [getUsers, onlineUsers])
console.log("users:", users);
console.log("filteredUsers:", filteredUsers);
console.log("selectedUser:", selectedUser);
  return (
    <div className={`bg-[#25223b] h-full p-5 rounded-xl overflow-hidden overflow-y-scroll text-black ${selectedUser ? "max-md:hidden" : " "}`}>
      <div className="pb-5">
      <div className="flex justify-between items-center">
    <img src={assets.logo} alt="logo" className='max-w-40'/>
     <div className="relative py-2 group">
     <img src={assets.menu_icon} alt="Menu" className='max-h-5 cursor-pointer'/>
     <div className='absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-[#dbd8e5] border border-gray-900 text-black-100 hidden group-hover:block'>
      <p  onClick={() => navigate('/profile')} className='cursor-pointer text-sm'>Edit Profile</p>
      <hr className='my-2 border-t border-gray-500'/>
      <p onClick={() => logout()} className='cursor-pointer text-sm'>Logout</p>
     </div>
     </div>
        </div>
      </div>
      <div className='bg-[#4e4d51] rounded-full flex items-center gap-2 py-3  px-4 mt-5'> 
       <img src={assets.search_icon} alt="Search"  className='w-3'/>
       <input  onChange={(e) =>setInput(e.target.value)} type="text" className='bg-transparent border-none outline-none text-white text-xs placeholder-[#c8c8c8] flex-1'  placeholder='Search User...'/>
      </div>
     <div className='flex flex-col'>
      {filteredUsers.map((user , index) => (
        <div  onClick={() =>{setSelectedUser(user) ; setUnseenMessages(prev =>({
          ...prev , [user._id] : 0 }))}}
         key={index} className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer max-sm:text-sm ${selectedUser ?._id === user._id && 'bg-[#282142]/50'} `}>
          <img src={user?.profilePic || assets.avatar_icon} alt="" className="w-10 h-10 rounded-full"/>
          <div className = 'flex flex-col leading-5 text-white'> 
              <p>{user.fullName}</p>
              {
                onlineUsers.includes(user._id)
                ? <span className='text-green-600 text-xs'>Online</span> 
                : <span className='text-red-600 text-xs'>Offline</span>
              }
          </div>
          {
            unseenMessages[user._id]  > 0 && <p className="absolute top-4 right-4 text-xs h-5 w-5 flex justify-center  items-center rounded-full bg-violet-500/50">
              {unseenMessages[user._id]}
              </p>
          }
          </div>
      ))}
      </div> 
    </div>
  )
}

export default Sidebar;