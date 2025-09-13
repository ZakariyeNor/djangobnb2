import React from 'react';
import Conversation from '../components/inbox/Conversation';
import apiService from '../services/apiService';
import { getUserId } from '../lib/actions';



const InboxPage = async () => {
  const userId = getUserId();

  if (!userId) {
    return (
      <main className='max-w-[1500px] mx-auto px-6 py-12'>
        <p>You need to be authenticated...</p>
      </main>
    )
  }
  const conversations = await apiService.get('/api/chat/')

  return (
    <main className='max-w-[1500px] mx-auto px-6 pb-6  space-y-4'>
        <h1 className="my-6 text-2xl">Inbox</h1>
        <Conversation />
        <Conversation />
        <Conversation />
        <Conversation />
    </main>
  )
}

export default InboxPage;