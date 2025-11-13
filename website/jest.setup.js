import { TextEncoder, TextDecoder } from "util";
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

import fetchMock from 'jest-fetch-mock';
fetchMock.enableMocks();

// import "whatwg-fetch";
// if (!process.env.VITE_API_URL) {
//   process.env.VITE_API_URL = "http://localhost:5000/api";
// }
