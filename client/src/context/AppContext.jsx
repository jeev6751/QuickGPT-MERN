import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AppContext = createContext();

const API_URL = "http://localhost:3000";

export const AppContextProvider = ({ children }) => {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);

    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light"
    );


    // Get logged-in user
    const fetchUser = async () => {

        try {

            const token = localStorage.getItem("token");

            if (!token) {
                setUser(null);
                return;
            }

            const response = await fetch(
                `${API_URL}/api/user/data`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success) {

                setUser(data.user);

            } else {

                localStorage.removeItem("token");
                setUser(null);

            }

        } catch (error) {

            console.log("Fetch user error:", error);

        }
    };


    // Get all chats
    const fetchUsersChats = async () => {

        try {

            const token = localStorage.getItem("token");

            if (!token) {
                setChats([]);
                setSelectedChat(null);
                return;
            }

            const response = await fetch(
                `${API_URL}/api/chat/get`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success) {

                setChats(data.chats);

                if (data.chats.length > 0) {

                    // Only select a chat if none is currently selected
                    if (!selectedChat) {
                        setSelectedChat(data.chats[0]);
                    }

                } else {

                    setSelectedChat(null);

                }

            } else {

                setChats([]);
                setSelectedChat(null);

            }

        } catch (error) {

            console.log("Fetch chats error:", error);

            setChats([]);
            setSelectedChat(null);

        }
    };


    // Create a new chat
    const createNewChat = async () => {

        try {

            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                return;
            }

            const response = await fetch(
                `${API_URL}/api/chat/create`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!data.success) {
                alert(data.message);
                return;
            }

            // Get latest chats
            const chatsResponse = await fetch(
                `${API_URL}/api/chat/get`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const chatsData = await chatsResponse.json();

            if (chatsData.success && chatsData.chats.length > 0) {

                setChats(chatsData.chats);

                // Newly created chat will be the latest one
                setSelectedChat(chatsData.chats[0]);

            }

        } catch (error) {

            console.log("Create chat error:", error);

            alert("Unable to create chat");

        }
    };


    // Theme
    useEffect(() => {

        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }

        localStorage.setItem("theme", theme);

    }, [theme]);


    // Check user when application starts
    useEffect(() => {

        fetchUser();

    }, []);


    // Fetch chats after login
    useEffect(() => {

        if (user) {

            fetchUsersChats();

        } else {

            setChats([]);
            setSelectedChat(null);

        }

    }, [user]);


    const value = {

        user,
        setUser,

        fetchUser,

        chats,
        setChats,

        fetchUsersChats,

        createNewChat,

        selectedChat,
        setSelectedChat,

        theme,
        setTheme,

        navigate
    };


    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};


export const useAppContext = () => useContext(AppContext);