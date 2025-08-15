import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000' }),
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (data) => ({ url: '/auth/register', method: 'POST', body: data }),
    }),                       
    loginUser: builder.mutation({
      query: (data) => ({ url: '/auth/login', method: 'POST', body: data }),
    }),
    getUsers: builder.query({
      query: () => ({
        url: '/users',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
    }),       
    getMessages: builder.query({                              
        query: ({ user1, user2 }) => `/messages/${user1}/${user2}`, 
    }), 
    
  }),
});

export const { useRegisterUserMutation, useLoginUserMutation, useGetUsersQuery, useGetMessagesQuery } = api;
