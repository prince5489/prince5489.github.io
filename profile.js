// Replace nil with a URL or a file path such as assets/certificate.pdf.
const profile = {
  email: 'py0020524@gmail.com',
  whatsapp: '918808498377',
  replyTime: 'Usually replies within a few hours',
  social: {
    Instagram: 'https://www.instagram.com/prince_yaduvanshi_1011/?hl=en',
    Github: 'https://github.com/prince5489',
    Telegram: 'https://t.me/Prince5489',
    LinkedIn: 'https://linkedin.com/in/prince-yadav-dev'
  },
  story: [
    'I’m Prince Yadav, a computer science and engineering student at Galgotias College of Engineering and Technology in Greater Noida. I’m working toward my B.Tech, which I expect to complete in 2027.',
    'I like working on the parts of a website people notice right away. When someone asks an AI assistant a question, how long should they wait before they see the first words?',
    'For GeminiMind, I chose a small AI model that runs in the browser. The first message starts the model download, and saved chats let people pick up a conversation later.',
    'On ShopSphere, I worked on both sides of the checkout process, from the shopper’s cart and payment to the store’s inventory dashboard.',
    'I’m looking for an internship where I can keep building web applications and learn from other engineers.'
  ],
  projects: [
    {
      name:'CampusFix', pinned:true, stack:'Next.js + PostgreSQL', symbol:'⌂',
      summary:'I built CampusFix so students in hostels and shared housing can follow a repair from the first report to the final check. A room QR code fills in the location, and students can describe the problem by voice in Hindi or English. AI suggests a category and priority for them to review. The system assigns an on-duty technician based on the type of repair and current workload. Students can review proof of the fix and reopen the ticket if the problem persists.',
      live:'https://mycampusfix.vercel.app/',
      github:'https://github.com/prince5489/Campusfix'
    },
    {
      name:'Speed Typer', stack:'HTML + CSS + JavaScript', symbol:'⌨',
      summary:'I built Speed Typer to help people practice typing in English and Hindi. Choose a difficulty and a 15- to 120-second test, then watch your words per minute and accuracy update as you type. After each round, review your mistakes and compare your score with your personal best.',
      live:'https://speed-typerr.vercel.app/',
      github:'https://github.com/prince5489/Speed-Typer/tree/speed-typerr-production'
    },
    {
      name:'MiniSocial', stack:'React + Express + MongoDB', symbol:'♡',
      summary:'I built MiniSocial, a social media app with a public feed anyone can browse. Members can sign in to share text and photos, like posts, and leave comments. I used React and Material UI for the feed and built the API with Express and MongoDB. Likes appear immediately, and comments load without a page refresh.',
      live:'https://social-post-app-555c.vercel.app/',
      github:'https://github.com/prince5489/social-post-app'
    },
    {
      name:'CareerOS', stack:'React + Vite', symbol:'◎',
      summary:'I built CareerOS to help students prepare for exams and job interviews. They can practice answering AI mock interview questions aloud, get personalized feedback, and use résumé analysis to make their applications more ATS-friendly.',
      live:'https://career-os-jyae.onrender.com/',
      github:'https://github.com/prince5489/career-os'
    },
    {
      name:'EmailPro', stack:'React + Node.js', symbol:'✉',
      summary:'I built EmailPro to help teams find potential customers and manage personalized email campaigns. Users can search for leads by keyword, customize email templates, and review campaign history. I used Nodemailer to automate email delivery.',
      live:'https://emailpro-ai-api-32wy.onrender.com/lead-discovery',
      github:'https://github.com/prince5489/AI-Campaign-Mail-Sender'
    },
    {
      name:'GeminiMind', stack:'React + Vite', symbol:'✦',
      summary:'I built GeminiMind, deployed as Gen-Nova, so people can chat with an AI model directly in their browser. The app saves up to 50 conversations on the device and offers optional cloud chat through OpenRouter.',
      live:'https://gen-nova.onrender.com/',
      github:'https://github.com/prince5489/Gen-nova'
    },
    {
      name:'ShopSphere', stack:'Next.js + Razorpay', symbol:'◍',
      summary:'I built ShopSphere, a marketplace where shoppers can compare products from multiple sellers, save favorites, pay with Razorpay, and track orders. I also built dashboards for sellers and admins to manage products, inventory, and revenue.',
      live:'https://shopsphere-prince5489.onrender.com/',
      github:'https://github.com/prince5489/shopsphere'
    }
  ],
  certificates: [
    {name:'Build a Backend REST API with Node JS from Scratch',issuer:'Udemy',date:'31 Dec 2026',file:'assets/Prince-Yadav-Node-REST-API.pdf'},
    {name:'UIUX with Figma and Adobe XD',issuer:'Udemy',date:'31 Dec 2026',file:'assets/Prince-Yadav-UIUX.pdf'},
    {name:'React.js Complete Guide: Build Interactive Web Applications',issuer:'Udemy',date:'30 Dec 2026',file:'assets/Prince-Yadav-React.pdf'},
    {name:'OpenAI AgentKit: Build AI Agents & Automate Workflows',issuer:'Udemy',date:'29 Dec 2026',file:'assets/Prince-Yadav-OpenAI-AgentKit.pdf'},
    {name:'Making Accessible Designs',issuer:'Adobe Digital Academy & Ladli Foundation Trust',date:'21 Dec 2026',file:'assets/Prince-Yadav-Making-Accessible-Designs.pdf'},
    {name:'Complete MySQL Bootcamp: Learn SQL Step by Step',issuer:'Udemy',date:'31 May 2026',file:'assets/Prince-Yadav-MySQL-Bootcamp.pdf'},
    {name:'Advanced Next.js & TypeScript Mastery',issuer:'Udemy',date:'Feb 2025',file:'nil'},
    {name:'Full-Stack Development 101: What is Full-Stack Development?',issuer:'Simplilearn SkillUp',date:'11 Jan 2025',file:'assets/Prince-Yadav-Full-Stack-Development-101.pdf'},
    {name:'Data Structures in C++ Course',issuer:'Scaler Topics',date:'09 Jan 2025',file:'assets/Prince-Yadav-Scaler-Data-Structures-Cpp.png'},
    {name:'Full Stack Web Development Specialization',issuer:'Coursera',date:'Jan 2025',file:'nil'}
  ],
  tech:'Html5 Css Javascript Typescript React Nextdotjs Nodedotjs Express Tailwindcss Python Mongodb Git Github Docker Vite Redis'.split(' ')
}
