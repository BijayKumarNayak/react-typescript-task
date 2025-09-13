# 🚀 Student Management System
This is a simple full-stack web application for managing student records. It features a registration form with data encryption, a login page, and a list of students with options to view, edit, and delete their information.

---

## ✨ Features
- **User Authentication**: A simple login form to access the application.  
- **Student Registration**: A form to add new students with encrypted data fields.  
- **Student Management**: View a list of all students, with functionalities to edit or delete records.  
- **Responsive Design**: The application is designed to be accessible on various devices, from mobile phones to desktops.  
- **Secure Data Handling**: Sensitive student information is encrypted before being stored.  

---

## 🛠 Tech Stack

- **React** – Component-based UI library  
- **TypeScript** – Type-safe JavaScript  
- **React Router** – Client-side routing  
- **Tailwind CSS** – Utility-first responsive design 
- **JSON Server** – Mock REST API for development   
- **Crypto-js** – Encrypt/decrypt sensitive fields (name, email, phone, password, etc.)

---

## ⚙️ Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or later)  
- npm (comes with Node.js)  


---


### Setup
```bash
# Clone the repository
git clone https://github.com/BijayKumarNayak/react-typescript-task.git

# Navigate to project folder
cd react-typescript-task

# Install dependencies
npm install

# Start JSON Server with db.json on port 5000
npm run server

# Run React App
npm run dev

React app runs on: http://localhost:3000

JSON Server runs on: http://localhost:5000/students

```
---
## 🔐 Encryption
Sensitive fields (**name, email, phone, address, password**) are **encrypted on the frontend** using **crypto-js** before being saved to `db.json`.  

- `encryptData(data, key)` → returns ciphertext  
- `decryptData(ciphertext, key)` → returns original plaintext  

⚠️ **Important**: In this demo, the secret key is **hardcoded** in `src/utils/crypto.ts`.  
For production:
- Use **environment variables**, or  
- A **key management service (KMS)**  

---

## 🛡️ How Encryption is Implemented
Sensitive data such as **full name, email, phone number, address, and password** are encrypted on the **frontend** before being sent to the server.  
The encryption is performed using **crypto-js** with a **symmetric encryption key**.

- **Encryption Function (`encryptData`)**:  
  - Takes the data to be encrypted and a secret key.  
  - Returns a **ciphertext string**.  
  - Used for all sensitive fields in **registration** and **edit forms**.  

- **Decryption Function (`decryptData`)**:  
  - Takes the encrypted data and the same secret key.  
  - Returns the **original plaintext**.  
  - Used when retrieving and displaying student data from the server.  

  ## Screenshots

  ![Login Page](./src/assets/login.png)
  ![Registration Page](./src/assets/registration.png)
  ![Student List](./src/assets/student%20list.png)
  ![Encrypted Data](./src/assets/Encrypted%20Data.png)
