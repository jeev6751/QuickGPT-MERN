import React from 'react'
import ReactMarkdown from 'react-markdown'
import Prism from 'prismjs'

import 'prismjs/components/prism-python'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-jsx'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-java'
import 'prismjs/components/prism-c'
import 'prismjs/components/prism-cpp'
import 'prismjs/components/prism-css'
import 'prismjs/components/prism-markup'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-sql'
import 'prismjs/components/prism-bash'

const Message = ({ message }) => {

    return (

        <div
            className={`flex ${
                message.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
            } mb-4`}
        >

            <div
                className={`max-w-[80%] rounded-lg px-4 py-3 ${
                    message.role === 'user'
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-200 dark:bg-[#583C79]/30'
                }`}
            >

                {message.isImage ? (

                    <img
                        src={message.content}
                        alt="Generated"
                        className="max-w-full rounded-lg"
                    />

                ) : (

                    <ReactMarkdown
                        components={{

                            code({
                                className,
                                children,
                                ...props
                            }) {

                                const match =
                                    /language-(\w+)/.exec(
                                        className || ''
                                    )

                                const code =
                                    String(children).replace(
                                        /\n$/,
                                        ''
                                    )

                                // Fenced code block
                                if (match) {

                                    const language = match[1]

                                    const grammar =
                                        Prism.languages[language]

                                    if (grammar) {

                                        const highlighted =
                                            Prism.highlight(
                                                code,
                                                grammar,
                                                language
                                            )

                                        return (
                                            <pre
                                                className={`language-${language}`}
                                            >
                                                <code
                                                    className={`language-${language}`}
                                                    dangerouslySetInnerHTML={{
                                                        __html:
                                                            highlighted
                                                    }}
                                                />
                                            </pre>
                                        )
                                    }

                                    // Unknown language
                                    return (
                                        <pre
                                            className={`language-${language}`}
                                        >
                                            <code
                                                className={`language-${language}`}
                                            >
                                                {children}
                                            </code>
                                        </pre>
                                    )
                                }

                                // Inline code
                                return (
                                    <code
                                        className={className}
                                        {...props}
                                    >
                                        {children}
                                    </code>
                                )
                            }

                        }}
                    >
                        {message.content}
                    </ReactMarkdown>

                )}

            </div>

        </div>

    )
}

export default Message