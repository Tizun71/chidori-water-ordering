# Chidori Water Ordering

Chidori Water Ordering is an **online water ordering application** built with **Next.js** and **Firebase Firestore**. The app allows users to manage their cart, and generate an order text that can be copied to send via messaging apps.

---

## Features

- **Cart Management**: Add, remove, and update item quantities.
- **Order Generation**: Automatically generate order text including item details, quantities, and customer information.
- **Copy Order Text**: Easily copy the order text to the clipboard for sending via messaging apps.
- **User Interface**: Clean and responsive UI built with **Tailwind CSS**.
---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Tizun71/chidori-water-ordering.git
cd chidori-water-ordering
```

### 2. Install dependencies

```bass
pnpm install
```

### 3. Configure Firebase
- Create a Firebase project at https://console.firebase.google.com/.
- Add your Firebase configuration to a .env.local file:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

### 4. Run application

```bash
npm run dev
```