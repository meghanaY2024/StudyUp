export const initialConversations = [
  {
    id: "conv-krishnaik",
    participantUsername: "krishnaik",
    participantName: "Krish Naik",
    participantAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Krish&backgroundColor=1e90ff",
    domain: "AI/ML • Data Science",
    unread: true,
    lastUpdated: "1m ago",
    messages: [
      {
        id: "m-k1",
        sender: "me",
        text: "Hi Krish! I'm confused about the difference between overfitting and underfitting. Could you explain it simply?",
        timestamp: "2m"
      },
      {
        id: "m-k2",
        sender: "krishnaik",
        text: "Sure! Think of overfitting as memorizing the training data instead of learning the general pattern.",
        timestamp: "2m"
      },
      {
        id: "m-k3",
        sender: "me",
        text: "So would increasing the training data help reduce overfitting?",
        timestamp: "1m"
      },
      {
        id: "m-k4",
        sender: "krishnaik",
        text: "Yes, more diverse training data can help. Regularization and simpler models can also help.",
        timestamp: "1m"
      },
      {
        id: "m-k5",
        sender: "me",
        text: "That makes sense. Thank you!",
        timestamp: "1m"
      }
    ]
  },
  {
    id: "conv-codewithharry",
    participantUsername: "codewithharry",
    participantName: "CodeWithHarry",
    participantAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Harry&backgroundColor=ff4757",
    domain: "Web Development",
    unread: true,
    lastUpdated: "2m ago",
    messages: [
      {
        id: "m-h1",
        sender: "me",
        text: "Hey! I'm learning JavaScript and I'm confused about async/await. When should I actually use it?",
        timestamp: "12m"
      },
      {
        id: "m-h2",
        sender: "codewithharry",
        text: "async/await makes asynchronous code easier to read. You'll commonly use it when working with APIs or other operations that return Promises.",
        timestamp: "10m"
      },
      {
        id: "m-h3",
        sender: "me",
        text: "So it's basically a cleaner way of handling Promises?",
        timestamp: "8m"
      },
      {
        id: "m-h4",
        sender: "codewithharry",
        text: "Exactly.",
        timestamp: "5m"
      },
      {
        id: "m-h5",
        sender: "me",
        text: "Got it. Thanks!",
        timestamp: "2m"
      }
    ]
  },
  {
    id: "conv-apnacollege",
    participantUsername: "apnacollege",
    participantName: "Apna College",
    participantAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Shradha&backgroundColor=2ed573",
    domain: "Programming • Placement Prep",
    unread: false,
    lastUpdated: "5m ago",
    messages: [
      {
        id: "m-a1",
        sender: "me",
        text: "Hi! I'm practicing DSA and recursion is really confusing me. How do I know when to use recursion?",
        timestamp: "25m"
      },
      {
        id: "m-a2",
        sender: "apnacollege",
        text: "Start by identifying whether the problem can be broken into smaller versions of itself.",
        timestamp: "20m"
      },
      {
        id: "m-a3",
        sender: "me",
        text: "Should I always draw the recursion tree?",
        timestamp: "15m"
      },
      {
        id: "m-a4",
        sender: "apnacollege",
        text: "For beginners, yes. It makes the calls and base case much easier to visualize.",
        timestamp: "10m"
      },
      {
        id: "m-a5",
        sender: "me",
        text: "Thanks! I'll try that.",
        timestamp: "5m"
      }
    ]
  },
  {
    id: "conv-nesoacademy",
    participantUsername: "nesoacademy",
    participantName: "Neso Academy",
    participantAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neso&backgroundColor=57606f",
    domain: "Hardware • Electronics",
    unread: true,
    lastUpdated: "15m ago",
    messages: [
      {
        id: "m-n1",
        sender: "me",
        text: "Could you explain the difference between a resistor, capacitor and inductor?",
        timestamp: "1h"
      },
      {
        id: "m-n2",
        sender: "nesoacademy",
        text: "A resistor opposes current, a capacitor stores energy in an electric field, and an inductor stores energy in a magnetic field.",
        timestamp: "55m"
      },
      {
        id: "m-n3",
        sender: "me",
        text: "That's much clearer. What should I learn next?",
        timestamp: "45m"
      },
      {
        id: "m-n4",
        sender: "nesoacademy",
        text: "Try learning how these three components behave in AC circuits.",
        timestamp: "30m"
      },
      {
        id: "m-n5",
        sender: "me",
        text: "Thank you!",
        timestamp: "15m"
      }
    ]
  },
  {
    id: "conv-englishwithlucy",
    participantUsername: "englishwithlucy",
    participantName: "English with Lucy",
    participantAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucy&backgroundColor=fd79a8",
    domain: "Language • Speaking",
    unread: false,
    lastUpdated: "45m ago",
    messages: [
      {
        id: "m-l1",
        sender: "me",
        text: "Hi! I'm trying to improve my English pronunciation. What should I practice every day?",
        timestamp: "2h"
      },
      {
        id: "m-l2",
        sender: "englishwithlucy",
        text: "Start with difficult sounds and practice speaking aloud for a few minutes every day.",
        timestamp: "1h 50m"
      },
      {
        id: "m-l3",
        sender: "me",
        text: "Should I record myself?",
        timestamp: "1h 30m"
      },
      {
        id: "m-l4",
        sender: "englishwithlucy",
        text: "Absolutely. Recording yourself helps you notice pronunciation and rhythm that you may not notice while speaking.",
        timestamp: "1h 10m"
      },
      {
        id: "m-l5",
        sender: "me",
        text: "Thank you! I'll start doing that.",
        timestamp: "45m"
      }
    ]
  }
];

export default initialConversations;
