import React, { useState } from "react";

const AIBot = () => {
  const [showBot, setShowBot] = useState(false);
  const [botInput, setBotInput] = useState("");
  const [botMessages, setBotMessages] = useState([]);

  // ✅ Bot Replies
/* ================= STATIC BOT RESPONSES ================= */
const botReplies = {
  // ===== Greetings =====
  hello: "Hello 👋 Welcome to Car Selling System",
  hi: "Hi there 🚗 How can I help you?",
  hey: "Hey 👋 Welcome to our car showroom",
  goodmorning: "Good Morning ☀️ Ready to explore cars?",
  goodevening: "Good Evening 🌙 Looking for a car?",
  goodnight: "Good Night 😴 Visit again soon!",
  howareyou: "I'm doing great 😄 How can I help you today?",
  whoareyou: "I am your Car Selling Assistant 🚘",
  whatisyourname: "You can call me CarBot 🤖",

  // ===== Project Information =====
  project: "This is a Car Selling System Project 🚗",
  aboutproject:
    "This project helps users buy, sell and manage cars online.",
  features:
    "Features include car listing, car booking, search, login and dashboard.",
  technology:
    "Technologies used are React.js, Node.js, Express.js and MongoDB.",
  frontend: "Frontend is developed using React.js.",
  backend: "Backend is developed using Node.js and Express.js.",
  database: "MongoDB is used to store car and user data.",
  api: "REST APIs are used for communication.",
  security: "User passwords are encrypted using bcrypt.",

  // ===== Car Related =====
  car: "We have many cars available for sale 🚘",
  cars: "You can explore all available cars in the dashboard.",
  buycar: "You can buy your favorite car easily.",
  sellcar: "Users can also sell their cars on this platform.",
  booking: "Car booking feature is available.",
  price: "Car prices depend on model and brand.",
  brands: "Available brands include BMW, Audi, Tesla and more.",
  model: "Different car models are available.",
  mileage: "Mileage details are shown with each car.",
  fuel: "Fuel types include Petrol, Diesel and Electric.",
  electriccar: "Electric cars are eco-friendly ⚡",
  sportscar: "Sports cars are available for premium users.",
  suv: "SUV cars are available for family trips.",
  sedan: "Sedan cars provide comfort and style.",
  luxurycar: "Luxury cars are available in premium category.",
  usedcar: "Second-hand cars are also available.",
  newcar: "Brand-new cars are available for purchase.",

  // ===== User Features =====
  login: "Enter your email and password to login.",
  register: "Create your account to buy or sell cars.",
  logout: "Click logout button to exit account.",
  profile: "Users can manage profile in dashboard.",
  dashboard: "Dashboard shows all cars and bookings.",
  search: "Use search bar to find cars quickly.",
  filter: "Filter cars by price, brand and fuel type.",
  wishlist: "Wishlist feature coming soon ❤️",
  compare: "Compare cars feature coming soon.",
  payment: "Online payment integration coming soon 💳",
  emi: "EMI calculator feature coming soon.",

  // ===== Admin Features =====
  admin: "Admin manages cars, users and bookings.",
  addcar: "Admin can add new cars.",
  deletecar: "Admin can remove car listings.",
  updatecar: "Admin can update car details.",
  manageusers: "Admin can manage all users.",
  managebooking: "Admin can manage all bookings.",

  // ===== Technical Questions =====
  react: "React.js is used for frontend development.",
  node: "Node.js handles backend server.",
  express: "Express.js manages APIs and routes.",
  mongodb: "MongoDB stores all application data.",
  jwt: "JWT is used for user authentication.",
  bcrypt: "bcrypt encrypts passwords securely.",
  json: "JSON is used for data exchange.",
  cors: "CORS handles frontend-backend communication.",

  // ===== General Questions =====
  time: `Current time is ${new Date().toLocaleTimeString()}`,
  date: `Today's date is ${new Date().toLocaleDateString()}`,
  motivation: "Dream big and work hard 💪",
  success: "Success comes with consistency 🚀",
  career: "Keep building projects to grow skills.",
  coding: "Coding practice improves problem-solving skills.",
  interview: "Practice projects and coding for interviews.",

  // ===== Fun =====
  joke: "Why did the car apply brakes? Because it saw a stop sign 😂",
  funfact: "Tesla cars can update software remotely 🚘",
  emoji: "🚗🔥😎",
  game: "Car racing mode activated 🏎️",

  // ===== Help Section =====
  help: "Ask me about cars, booking, project or technologies.",
  support: "Support team available soon.",
  issue: "Please describe your issue clearly.",
  error: "Check console for error details.",
  install: "Run npm install to install dependencies.",
  start: "Run npm start to start the project.",
  deploy: "You can deploy project using Vercel or Render.",

  // ===== Developer =====
  developer: "This Car Selling System is developed by Isha 💻",
  whoisdeveloper: "Isha is a full-stack developer.",
  skills: "Developer skills include React, Node.js and MongoDB.",
  portfolio: "Portfolio website coming soon 🚀",

  // ===== Car Brands =====
  bmw: "BMW cars are known for luxury and performance.",
  audi: "Audi cars provide premium comfort and design.",
  tesla: "Tesla is famous for electric vehicles ⚡",
  toyota: "Toyota cars are reliable and fuel efficient.",
  honda: "Honda cars are known for smooth performance.",
  mahindra: "Mahindra SUVs are powerful and durable.",
  tata: "Tata offers affordable and safe cars.",

  // ===== Extra =====
  bookingstatus: "You can check booking status in dashboard.",
  availablecars: "All available cars are listed on homepage.",
  contact: "Contact support for more details.",
  location: "Cars are available in multiple cities.",
  showroom: "Virtual showroom available online 🚘",
};


  // ✅ Send Message
  const sendBotMessage = () => {
    if (!botInput.trim()) return;

    const userMessage = {
      message: botInput,
      fromSelf: true,
    };

    const key = Object.keys(botReplies).find((k) =>
      botInput.toLowerCase().includes(k)
    );

    const reply = key
      ? botReplies[key]
      : "Sorry, I don't understand 😅";

    const botReply = {
      message: reply,
      fromSelf: false,
    };

    setBotMessages((prev) => [...prev, userMessage, botReply]);

    setBotInput("");
  };

  return (
    <>
      {/* ✅ CSS */}
      <style>{`
        .ai-bot-icon {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 65px;
          height: 65px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 30px;
          cursor: pointer;
          box-shadow: 0 5px 20px rgba(0,0,0,0.3);
          z-index: 9999;
          transition: 0.3s;
        }

        .ai-bot-icon:hover {
          transform: scale(1.1);
        }

        .ai-chat-box {
          position: fixed;
          bottom: 100px;
          right: 20px;
          width: 350px;
          height: 500px;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 40px rgba(0,0,0,0.2);
          z-index: 9999;
        }

        .ai-header {
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          color: white;
          padding: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .ai-header h4 {
          margin: 0;
        }

        .close-btn {
          cursor: pointer;
          font-size: 20px;
        }

        .ai-messages {
          flex: 1;
          padding: 15px;
          overflow-y: auto;
          background: #f5f7fb;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .bot-message {
          padding: 12px;
          border-radius: 15px;
          max-width: 75%;
          font-size: 14px;
          word-wrap: break-word;
        }

        .bot-message.user {
          align-self: flex-end;
          background: #2575fc;
          color: white;
        }

        .bot-message.bot {
          align-self: flex-start;
          background: white;
          color: #333;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .ai-input {
          display: flex;
          padding: 10px;
          border-top: 1px solid #ddd;
          background: white;
        }

        .ai-input input {
          flex: 1;
          padding: 12px;
          border: none;
          outline: none;
          border-radius: 25px;
          background: #f1f3f6;
          font-size: 14px;
        }

        .ai-input button {
          margin-left: 10px;
          padding: 12px 18px;
          border: none;
          border-radius: 25px;
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          color: white;
          cursor: pointer;
        }

        .ai-input button:hover {
          opacity: 0.9;
        }

        @media (max-width: 480px) {
          .ai-chat-box {
            width: 90%;
            right: 5%;
            height: 450px;
          }
        }
      `}</style>

      {/* ✅ Floating Icon */}
      <div
        className="ai-bot-icon"
        onClick={() => setShowBot(!showBot)}
      >
        🤖
      </div>

      {/* ✅ Chat Box */}
      {showBot && (
        <div className="ai-chat-box">
          <div className="ai-header">
            <h4>AI Assistant</h4>

            <span
              className="close-btn"
              onClick={() => setShowBot(false)}
            >
              ✖
            </span>
          </div>

          <div className="ai-messages">
            {botMessages.map((msg, index) => (
              <div
                key={index}
                className={`bot-message ${
                  msg.fromSelf ? "user" : "bot"
                }`}
              >
                {msg.message}
              </div>
            ))}
          </div>

          <div className="ai-input">
            <input
              type="text"
              placeholder="Ask something..."
              value={botInput}
              onChange={(e) => setBotInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendBotMessage();
                }
              }}
            />

            <button onClick={sendBotMessage}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIBot;