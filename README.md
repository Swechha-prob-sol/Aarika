# Aarika - React Fashion Storefront (FEE-2 Project)

Create React App se banaya hua frontend-only e-commerce project hai (Women, Men, Kids, New Arrivals, Sales, Wishlist, Cart, aur checkout receipt flow ke saath).

Abhi koi backend ya real database connect nahi kiya hai — login, signup, user profile, cart aur wishlist sab `localStorage` mein store hote hain.

## Kaise Chalana Hai (Local Setup)

Project folder mein jaake yeh commands chalao:

### `npm start`

Dev mode mein app start karta hai.\
Browser mein [http://localhost:3000](http://localhost:3000) kholke check kar sakte ho. File save karte hi page reload ho jaata hai.

### `npm test`

CRA ka default test runner watch mode mein start karta hai (agar tests update kiye hon toh).

### `npm run build`

Production bundle `build` folder mein banata hai, deploy karne ke liye ready.

## Quick Notes (Baad Mein Kaam Aayenge)

- Images `public/photos` aur `src/photos` mein rakhi hain; `ProductCard` path normalize karke load karta hai.
- Payment page pe abhi koi real gateway nahi hai, demo order ke baad local JS se hi PDF receipt generate hoti hai.
- Login, Cart, Wishlist aur My Account routes protected hain — bina sign-in ke modal khul jaata hai.
