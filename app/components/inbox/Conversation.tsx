import { useRouter } from 'next/router';




const Conversation = () => {
  return (
    <div className="px-6 py-4 border border-gray-300 rounded cursor-pointer">
        <p className="mb-6 text-xl">John Doe</p>
        <p className="text-airbnb-dark">Go to conversation</p>
    </div>
  )
}

export default Conversation