import React, { useEffect, useState, useRef } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import Message from './message'

const Chatbox = () => {

    const containerRef = useRef(null)

    const {
    selectedChat,
    theme,
    fetchUser
    } = useAppContext()

    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(false)

    const [prompt, setPrompt] = useState('')
    const [mode, setMode] = useState('text')
    const [isPublished, setIsPublished] = useState(false)


    // Send prompt
    const onSubmit = async (e) => {

        e.preventDefault()

        if (!prompt.trim()) return

        if (!selectedChat) {
            alert('Please create a new chat first')
            return
        }

        try {

            setLoading(true)

            const token = localStorage.getItem('token')

            if (!token) {
                alert('Please login first')
                return
            }

            const currentPrompt = prompt


            // Show user's message immediately
            const userMessage = {
                role: 'user',
                content: currentPrompt,
                isImage: false
            }

            setMessages((previousMessages) => [
                ...previousMessages,
                userMessage
            ])

            setPrompt('')


            // Send request to backend
            const response = await fetch(
                'http://localhost:3000/api/chat/generate',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },

                    body: JSON.stringify({
                    chatId: selectedChat._id,
                    prompt: currentPrompt,
                    mode: mode,
                    isPublished: isPublished
                })
                }
            )


            const data = await response.json()


           if (data.success) {

            const aiMessage = {
                role: 'assistant',
                content: data.response,
                isImage: data.isImage
            }

            setMessages((previousMessages) => [
                ...previousMessages,
                aiMessage
            ])

            // Update user's credits in Sidebar
            await fetchUser()

        } else {

            alert(data.message)

        }

        } catch (error) {

            console.log('Chat error:', error)

            alert('Unable to generate response')

        } finally {

            setLoading(false)

        }
    }


    // Load selected chat messages
    useEffect(() => {

        if (selectedChat) {

            setMessages(
                selectedChat.messages || []
            )

        } else {

            setMessages([])

        }

    }, [selectedChat])


    // Scroll to bottom
    useEffect(() => {

        if (containerRef.current) {

            containerRef.current.scrollTo({
                top: containerRef.current.scrollHeight,
                behavior: 'smooth'
            })

        }

    }, [messages])


    return (

        <div className='flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40'>


            {/* Chat Messages */}

            <div
                ref={containerRef}
                className='flex-1 mb-5 overflow-y-scroll'
            >

                {messages.length === 0 && (

                    <div className='h-full flex flex-col items-center justify-center gap-2 text-primary'>

                        <img
                            src={
                                theme === 'dark'
                                    ? assets.logo_full
                                    : assets.logo_full_dark
                            }
                            alt=""
                            className='w-full max-w-56 sm:max-w-68'
                        />

                        <p className='mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white'>
                            Ask me anything.
                        </p>

                    </div>

                )}


                {messages.map((message, index) => (

                    <Message
                        key={index}
                        message={message}
                    />

                ))}


                {/* Loading */}

                {loading && (

                    <div className='loader flex items-center gap-1.5'>

                        <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>

                        <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>

                        <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>

                    </div>

                )}

            </div>


            {/* Publish Generated Image */}

            {mode === 'image' && (

                <label className='inline-flex items-center gap-2 mb-3 text-sm mx-auto'>

                    <p className='text-xs'>
                        Publish Generated Image to Community
                    </p>

                    <input
                        type="checkbox"
                        className='cursor-pointer'
                        checked={isPublished}
                        onChange={(e) =>
                            setIsPublished(e.target.checked)
                        }
                    />

                </label>

            )}


            {/* Prompt Input */}

            <form
                onSubmit={onSubmit}
                className='bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center'
            >


                {/* Mode */}

                <select
                    onChange={(e) =>
                        setMode(e.target.value)
                    }
                    value={mode}
                    className='text-sm pl-3 pr-2 outline-none'
                >

                    <option
                        className='dark:bg-purple-900'
                        value="text"
                    >
                        Text
                    </option>

                    <option
                        className='dark:bg-purple-900'
                        value="image"
                    >
                        Image
                    </option>

                </select>


                {/* Prompt */}

                <input
                    onChange={(e) =>
                        setPrompt(e.target.value)
                    }
                    value={prompt}
                    type="text"
                    placeholder="Type your prompt here..."
                    className='flex-1 w-full text-sm outline-none'
                    required
                />


                {/* Send */}

                <button
                    type="submit"
                    disabled={loading}
                >

                    <img
                        src={
                            loading
                                ? assets.stop_icon
                                : assets.send_icon
                        }
                        className='w-8 cursor-pointer'
                        alt=""
                    />

                </button>

            </form>

        </div>
    )
}

export default Chatbox