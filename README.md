# TradePro - Intelligent Field Service Management

<img width="2780" height="1994" alt="image" src="https://github.com/user-attachments/assets/5e576e63-ba49-439c-821d-e1bb4b83b1cd" />


**TradePro** is a modern, AI-powered web application designed to streamline operations for independent tradespeople. It combines robust scheduling, automated invoicing and intelligent route planning into a single, mobile-responsive dashboard.

Built with **Next.js**, **TypeScript**, and **Tailwind CSS**, it leverages **Google Gemini AI** and **Google Maps API** to act as a smart assistant—automating mundane tasks like data entry, client communication and navigation.

##  Key Features

###  AI-Powered Automation (Gemini Integration)
- **Natural Language Booking**: Simply type *"Book a boiler service for John at 10am tomorrow"* and the AI parses the details to create a job instantly.
- **Smart Email Drafting**: Generates professional, context-aware emails for sending invoices and reminders with a single click.
- **Intelligent Summaries**: Automatically extracts key job details from unstructured notes.


###  Core Business Tools
- **Weekly Schedule View**: Drag-and-drop style calendar for managing appointments.
- **Automated Invoicing**: Generates professional PDF invoices instantly.
- **Tax Calculator**: Real-time estimation of tax obligations for self-employed traders.
- **Mobile-First Design**: Fully responsive interface that works perfectly on smartphones in the field.

##  Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Framer Motion](https://www.framer.com/motion/)
- **AI**: [Google Gemini API](https://ai.google.dev/) (Generative AI)

- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)
- **Icons**: [Lucide React](https://lucide.dev/)

##  Getting Started

### Prerequisites
- Node.js 18+ installed
- Google Cloud API Key (Maps JS, Places, Routes enabled)
- Google Gemini API Key

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/trade-pro.git
    cd trade-pro
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env.local` file in the root directory:
    ```env
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
    NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.


## 🔮 Future Roadmap

- [ ] **Backend Integration**: Connect to Supabase/Firebase for real-time data persistence.
- [ ] **Auth**: Implement user authentication (Clerk/NextAuth).
- [ ] **Voice Commands**: Hands-free control for driving mode.

---

*Created by Nicola Berry - 2025*
