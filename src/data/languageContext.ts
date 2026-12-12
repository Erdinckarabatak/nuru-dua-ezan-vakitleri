import {createContext} from 'react';
import type {LanguageCode} from './translations';
export const LanguageContext = createContext<LanguageCode>('tr');
