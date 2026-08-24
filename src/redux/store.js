import {configureStore} from '@reduxjs/toolkit';
// import mediaReducer from './slices/mediaSlice';
import searchReducer from './feature/searchSlice'
import collectionReducer from './feature/collectionSlice';


export const Store = configureStore({
    reducer: {
        // media: mediaReducer,
        search: searchReducer,
        collection:collectionReducer
    },
});