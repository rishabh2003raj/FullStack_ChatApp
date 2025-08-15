import React, { useEffect, useState } from 'react';
import { useGetUsersQuery } from '../api/apiSlice';
import socket from '../socket';
import './Chat.css';
import { useGetMessagesQuery } from '../api/apiSlice';

export default function Chat() {
  const user = JSON.parse(localStorage.getItem('user'));
  const { data: users = [] } = useGetUsersQuery();
  const [receiver, setReceiver] = useState(null);
  const [content, setContent] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (user?.id) {
      socket.emit('join', user.id);
    }
  }, [user]);

  useEffect(() => {
    const onNewMessage = (msg) => {
      const isCurrentChat =
        (msg.senderId === user.id && msg.receiverId === receiver?.id) ||
        (msg.receiverId === user.id && msg.senderId === receiver?.id);
      if (isCurrentChat) {
        setMessages((prev) => [...prev, msg]);
      }
    };
    socket.on('newMessage', onNewMessage);
    return () => socket.off('newMessage', onNewMessage);
  }, [receiver, user]);

  const sendMessage = () => {
    if (receiver && content.trim()) {
      socket.emit('sendMessage', {
        senderId: user.id,
        receiverId: receiver.id,
        content,
      });
      setContent('');
    }
  };

  return (
    <div className="chat-container">
      <div className="users-list">
        <h3>Users</h3>
        {users.filter(u => u.id !== user.id).map((u) => (
          <div
            key={u.id}
            className={`user ${receiver?.id === u.id ? 'active' : ''}`}
            onClick={() => {
              setReceiver(u);
              setMessages([]);
              fetch(`http://localhost:5000/messages/${user.id}/${u.id}`)
                .then(res => res.json())
                .then(data => setMessages(data));
            }}
          >
            <img
              className="avatar"
              src={`https://ui-avatars.com/api/?name=${u.username}&background=random`}
              alt={u.username}
            />
            {u.username}
          </div>
        ))}
      </div>

      <div className="chat-box">
        {receiver ? (
          <>
            <div className="messages">
              {messages.map((m, i) => {
                const isMine = m.senderId === user.id;
                const sender = isMine ? user : receiver;
                return (
                  <div
                    key={i}
                    className={`message-wrapper ${isMine ? 'sent' : 'received'}`}
                  >
                    <img
                      className="avatar"
                      src={`https://ui-avatars.com/api/?name=${sender.username}&background=0D8ABC&color=fff`}
                      alt={sender.username}
                    />
                    <div className="message">{m.content}</div>
                  </div>
                );
              })}
            </div>

            <div className="send-box">
              <input
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Type your message..."
              />
              <button onClick={sendMessage}>Send</button>
            </div>
          </>
        ) : (
          <div className="empty-chat">Select a user to start chatting</div>
        )}
      </div>
    </div>
  );
}
