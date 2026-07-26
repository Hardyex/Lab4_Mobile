import { createSlice, configureStore } from '@reduxjs/toolkit';

const generateId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const mapContacts = contact => {
  const { name, picture, phone, cell, email } = contact;

  return {
    id: generateId(),
    name: name.first + ' ' + name.last,
    avatar: picture.large,
    phone,
    cell,
    email,
    favorite: Math.random() < 0.1 ? true : false,
  };
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: {
    contacts: [],
  },
  reducers: {
    fetchContactsSuccess: (state, action) => {
      state.contacts = action.payload;
    },
    toggleFavorite: (state, action) => {
      const contact = state.contacts.find(c => c.id === action.payload);
      if (contact) {
        contact.favorite = !contact.favorite;
      }
    },
  },
});

export const { fetchContactsSuccess, toggleFavorite } = contactsSlice.actions;

const Store = configureStore({
  reducer: contactsSlice.reducer,
});

export default Store;
