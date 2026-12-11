/**
 * @typedef {Object} StoryChapter
 * @property {string} id
 * @property {string} number
 * @property {string} title
 * @property {string} purpose
 * @property {string[]} knownFacts
 * @property {string[] | string | null} myWords
 * @property {string | null} photoId
 */

/** @type {StoryChapter[]} */
export const storyChapters = [
  {
    id: 'story-1',
    number: '01',
    title: "Where I'm from",
    purpose: 'A sense of place before any code.',
    knownFacts: [
      'From Nayagarh, Odisha, India.',
      'Studied 10th (Matriculation) at B.C.N. High School, Ranpur.',
      'Studied +2 at Divine Higher Secondary College, Nayagarh.',
    ],
    myWords: [
      "Growing up in Nayagarh, especially Ranpur, has been a beautiful experience. It's a peaceful place surrounded by nature, greenery, hills, and a strong sense of community. Life here is a little slower compared to big cities, but that's what makes it special. People are friendly, traditions are meaningful, and every corner holds a memory.",
      "If a college friend visited me for a day, I would first take them around Ranpur to explore its natural beauty, visit Maa Maninag Temple, enjoy the local food, and show them some of my favourite places. I'd also spend time sharing childhood memories and enjoying the simple beauty of my hometown.",
      "For me, Ranpur isn't just a place where I grew up; it's a part of who I am.",
      'Growing up in Ranpur taught me the importance of hard work, patience, and staying connected to my roots. My family has always encouraged me to keep learning, stay disciplined, and never give up when things get difficult.',
      "One thing I learned from my surroundings is that success doesn't happen overnight. It takes consistent effort, curiosity, and the willingness to improve every day.",
      "I carry these lessons into my work today. Whether I'm learning Python, exploring Data Science, or building a website, I believe in starting small, solving problems step by step, and never being afraid of making mistakes. For me, every challenge is an opportunity to learn something new.",
    ],
    photoId: null,
  },
  {
    id: 'story-2',
    number: '02',
    title: 'How I got into code',
    purpose: 'Starting CSE and aiming for software and web work.',
    knownFacts: [
      'Started B.Tech in Computer Science and Engineering at GEC Autonomous College, Bhubaneswar in July 2023.',
      'Focused on software development and web technologies.',
    ],
    myWords: [
      'My coding journey started during my B.Tech journey when I first explored programming and saw how a few lines of code could turn into something meaningful on a computer screen. I started with basic C and Python programs, experimenting with simple logic, variables, and loops.',
      "My first attempt was building a simple calculator. It wasn't perfect at first, and I faced a few errors, but fixing those errors made me more curious about programming. That small experience motivated me to explore Python, web development, and Data Science.",
      'I still believe that every great developer starts with a simple program and the curiosity to build something better.',
      'I chose Computer Science and Engineering because I was always curious about technology and wanted to understand how websites, applications, and software actually work. I liked the idea of using creativity and logical thinking to solve real-world problems through technology.',
      'My learning journey started with online resources, especially YouTube tutorials, where I explored programming basics and gradually started practising Python, C, HTML, CSS, and JavaScript. I learned that practical experience is just as important as theoretical knowledge.',
      "I believe in learning by doing. Whenever I discover something new, I try to practise it, experiment with it, and build small projects. That's how I continue improving my technical skills.",
    ],
    photoId: null,
  },
  {
    id: 'story-3',
    number: '03',
    title: 'The first thing that broke',
    purpose: 'Honest lessons from debugging.',
    knownFacts: [],
    myWords: [
      "The bug happened while working on my Online Shopping Cart project. I was implementing the product listing and shopping cart functionality using JavaScript. One issue I faced was that the Add to Cart button wasn't updating the cart correctly because of an incorrect DOM element reference and a small mistake in the event-handling logic.",
      'I fixed it by inspecting the browser console, checking the element IDs, and correcting the JavaScript event listener. After testing it again, the cart started working properly.',
      'This experience taught me to pay attention to small details and understand errors instead of just copying solutions from the internet.',
    ],
    photoId: null,
  },
  {
    id: 'story-4',
    number: '04',
    title: 'What I build now',
    purpose: 'A current snapshot of projects, stack, and internships.',
    knownFacts: [
      'Core stack: PHP, JavaScript, Laravel, React JS, HTML5, CSS3, Bootstrap, Tailwind CSS, MySQL, Git, GitHub, VS Code.',
      'Built Online Shopping Cart, Product Listing with Filters, Marginalia (Python, Streamlit, scikit-learn), and the final-year Hospital and Clinic Appointment System (Supabase).',
      'Completed internships at Skillotech, Internshala, and Reinex.ai.',
    ],
    myWords: [
      "Currently, I'm focusing on building my Online Shopping Cart project as part of my final-year B.Tech journey. I'm using Node.js for backend development, HTML, CSS, and JavaScript for the frontend, and exploring Supabase/InsForge for database and backend services. I also use VS Code, Git, and GitHub to manage and develop my projects.",
      "Alongside web development, I'm improving my Python and Data Science skills by practising programming, working with data, and exploring new technologies.",
      'What I enjoy most is backend development because I like understanding how things work behind the scenes, writing logic, managing data, and solving problems. I also enjoy creating clean, user-friendly interfaces. My goal is to become a developer who can turn ideas into useful, working applications.',
      'Building Marginalia with Python, Streamlit, and scikit-learn felt quite different from my traditional web development projects. In web projects, I usually focus on designing interfaces, handling user interactions, and managing backend functionality. But with Marginalia, I got to explore how data and machine learning can work together to create something intelligent.',
      'What surprised me most was how machine learning could identify patterns in data and produce useful results with relatively simple Python code. Streamlit also made it easier to turn Python scripts into interactive applications without building a complete frontend from scratch.',
      'This project helped me understand the practical side of Data Science and made me more interested in Python, machine learning, and building data-driven applications.',
    ],
    photoId: 'story-desk',
  },
  {
    id: 'story-5',
    number: '05',
    title: "What I'm figuring out",
    purpose: 'Certifications completed and areas still in progress.',
    knownFacts: [
      'Completed Python Programming and Microsoft Excel Specialist (Uniathena).',
      'Completed Google Cloud Foundations and HTML Development (Coursera).',
    ],
    myWords: [
      'Over the next six months, I want to improve my problem-solving skills, strengthen my Python and JavaScript fundamentals, and gain more practical experience in full-stack development and Data Science.',
      'One area I want to improve is understanding how backend systems work, especially API integration, database management, authentication, and writing clean, maintainable code. Sometimes, understanding complex programming logic and choosing the right approach to solve a problem can be challenging for me.',
      'If I had 30 minutes with a senior developer, I would ask: "How do you approach a real-world problem, break it into smaller tasks, and design a scalable solution? What skills should a beginner focus on to become a confident developer?"',
      'My goal is not just to learn more technologies but to become someone who can independently build projects, solve problems, and continuously improve.',
    ],
    photoId: null,
  },
  {
    id: 'story-6',
    number: '06',
    title: 'Outside the screen',
    purpose: 'Sports, quizzes, and life outside the code editor.',
    knownFacts: [
      'Won 2nd prize in powerlifting in Bhubaneswar.',
      'Won 3rd prize in badminton at GEC.',
      'Participated in a quiz competition and a math quiz at GEC.',
    ],
    myWords: [
      'Winning 2nd prize in powerlifting in Bhubaneswar was one of the most memorable achievements of my life. It took consistency, discipline, and dedication to prepare for the competition. I focused on regular training, improving my strength, maintaining my routine, and pushing myself beyond my comfort zone.',
      'Standing on stage and receiving the recognition felt amazing. It gave me confidence and reminded me that hard work and patience really pay off.',
      'Lifting gives me something different from coding. Coding challenges my mind, while powerlifting challenges my physical strength and mental toughness. The gym teaches me discipline, consistency, and how to stay strong even when things get difficult.',
      "I believe both have something in common: progress doesn't happen overnight. Whether I'm writing code or lifting weights, I believe in showing up, putting in the effort, and improving a little every day.",
      'Apart from coding, I enjoy participating in sports and extracurricular activities. One of my memorable college achievements was winning 3rd prize in the GEC badminton tournament. It was a great experience that taught me teamwork, focus, sportsmanship, and the importance of staying consistent.',
      'I also participated in quizzes and math quiz competitions at GEC, which helped me improve my general knowledge, logical thinking, and confidence.',
      'When I step away from my laptop, I enjoy playing badminton, working out at the gym, listening to music, and spending quality time with friends. These activities help me refresh my mind and maintain a balance between technology and everyday life.',
      "I believe personal growth isn't limited to academics or coding. Sports, competitions, and social experiences also play an important role in building confidence and personality.",
    ],
    photoId: 'beyond-stage',
  },
  {
    id: 'story-7',
    number: '07',
    title: 'What I believe about building',
    purpose: 'Using structured context alongside AI coding tools.',
    knownFacts: [
      'Builds projects using a six-file context method (project overview, architecture, UI, code standards, workflow rules, progress tracker) when working with AI coding tools.',
    ],
    myWords: [
      'I follow three important habits when I code.',
      'First, I try to keep my code clean, readable, and well-organised. I use meaningful variable and function names, add comments where necessary, and avoid making the code more complicated than it needs to be.',
      'Second, I prefer to break big problems into smaller tasks. I test each part step by step, check for errors, and try to understand the reason behind a bug instead of simply copying a solution.',
      'Third, I believe in continuous learning. I regularly practise programming, review my code, and look for ways to improve its performance and structure.',
      'When it comes to AI tools, I see them as helpful coding partners. My six-file context method helps me give AI tools organised project information, so they can understand the project structure, requirements, and existing code before suggesting changes. This makes the development process more focused and consistent.',
      "However, I don't want AI to do all the thinking for me. I still prefer to write and understand important logic by hand, test the application myself, debug errors, and review AI-generated code before using it. I believe AI should help developers work smarter and learn faster, not replace their problem-solving skills.",
      'My principle is simple: Use AI to accelerate development, but take responsibility for every line of code you build.',
    ],
    photoId: null,
  },
  {
    id: 'story-8',
    number: '08',
    title: "Who I'd like to meet",
    purpose: 'Opening conversations with fellow builders.',
    knownFacts: [
      'Fellow students, builders, and developers in Odisha and beyond who want to swap feedback, pair, or talk through projects.',
    ],
    myWords: [
      'I would love to connect and build with developers who are passionate about Python, Data Science, AI, and full-stack web development. I especially enjoy meeting people who share ideas, work on real projects, solve problems together, and help each other grow. I would also love to learn from experienced developers and understand how they approach real-world challenges.',
      'A message from a visiting developer that would genuinely make my day would be something like: "Hey Rakesh, I checked out your projects and really liked your approach. Would you be interested in collaborating on something together?" For me, even a small opportunity to connect, exchange ideas, or build something meaningful would be motivating.',
      "What I can offer right now is my willingness to learn, consistency, and practical skills in Python, HTML, CSS, JavaScript, and beginner-level backend development. I can help with basic Python tasks, frontend development, testing, debugging, project ideas, and honest feedback. I'm still growing as a developer, but I'm always ready to contribute, share what I know, and learn from others.",
      "I believe great things happen when people share knowledge and work together. I'm not just looking for opportunities to grow myself; I also want to become someone who can support others and create something valuable as part of a team.",
      "My message: Let's connect, share ideas, learn together, and build something meaningful. 🚀",
    ],
    photoId: null,
  },
];
