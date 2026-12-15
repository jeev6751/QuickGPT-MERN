import React, { useEffect, useState } from 'react'
import Loading from '../pages/loading'
import { useAppContext } from '../context/AppContext'

const Credits = () => {

    const { user, fetchUser } = useAppContext()

    const [plans, setPlans] = useState([])
    const [loading, setLoading] = useState(true)
    const [buying, setBuying] = useState(false)


    // Get credit plans
    const fetchPlans = async () => {

        try {

            const response = await fetch(
                'http://localhost:3000/api/credits/plans'
            )

            const data = await response.json()

            if (data.success) {

                setPlans(data.plans)

            } else {

                console.log(data.message)

            }

        } catch (error) {

            console.log('Credit plans error:', error)

        } finally {

            setLoading(false)

        }
    }


    // Buy credits
    const buyCredits = async (planId) => {

        try {

            if (!user) {

                alert("Please login first")
                return

            }


            if (user.credits > 20) {

                alert(
                    "You can purchase credits only when your credits are 20 or below."
                )

                return

            }


            setBuying(true)


            const token = localStorage.getItem("token")


            const response = await fetch(
                'http://localhost:3000/api/payment/create-order',
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        planId: planId
                    })
                }
            )


            const data = await response.json()


            if (data.success) {

                alert(
                    `Credits purchased successfully!\nYour credits: ${data.credits}`
                )

                // Get updated user information
                await fetchUser()

            } else {

                alert(data.message)

            }

        } catch (error) {

            console.log("Buy credits error:", error)

            alert("Unable to purchase credits")

        } finally {

            setBuying(false)

        }
    }


    useEffect(() => {

        fetchPlans()

    }, [])


    if (loading) return <Loading />


    return (

        <div className='max-w-7xl h-screen overflow-y-scroll mx-auto px-4 sm:px-6 lg:px-8 py-12'>

            <h2 className='text-3xl font-semibold text-center mb-10 xl:mt-30 text-gray-800 dark:text-white'>
                Credit Plans
            </h2>


            <div className='flex flex-wrap justify-center gap-8'>

                {plans.map((plan) => (

                    <div
                        key={plan._id}
                        className={`border border-gray-200 dark:border-purple-700 rounded-lg shadow hover:shadow-lg transition-shadow p-6 min-w-[300px] flex flex-col ${
                            plan._id === 'pro'
                                ? 'bg-purple-50 dark:bg-purple-900'
                                : 'bg-white dark:bg-transparent'
                        }`}
                    >

                        <div className='flex-1'>

                            <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-2'>
                                {plan.name}
                            </h3>


                            <p className='text-2xl font-bold text-purple-600 dark:text-purple-300 mb-4'>

                                ${plan.price}

                                <span className='text-base font-normal text-gray-600 dark:text-purple-200'>
                                    {' '}/ {plan.credits} credits
                                </span>

                            </p>


                            <ul className='list-disc list-inside text-sm text-gray-700 dark:text-purple-200 space-y-1'>

                                {plan.features.map((feature, index) => (

                                    <li key={index}>
                                        {feature}
                                    </li>

                                ))}

                            </ul>

                        </div>


                        <button
                            onClick={() => buyCredits(plan._id)}
                            disabled={buying}
                            className='mt-6 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 disabled:bg-gray-400 text-white font-medium py-2 rounded transition-colors cursor-pointer'
                        >

                            {buying ? "Processing..." : "Buy Now"}

                        </button>

                    </div>

                ))}

            </div>

        </div>

    )
}

export default Credits