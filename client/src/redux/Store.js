import { configureStore } from '@reduxjs/toolkit';
import { authreducer } from './slices/authslices.js';

const Store = configureStore(
    {
        reducer: {
          auth:authreducer
        },
        
    }
)


export default Store;