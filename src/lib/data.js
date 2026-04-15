export const friends = [
  {
    id: 1,
    name: "Emma Wilson",
    picture: "https://picsum.photos/id/64/300/300",
    email: "emma.wilson@example.com",
    days_since_contact: 62,
    status: "overdue",
    tags: ["former colleague", "mentor"],
    bio: "Former colleague, great mentor",
    goal: 30,
    next_due_date: "2026-02-27",
  },
  {
    id: 2,
    name: "David Kim",
    picture: "https://picsum.photos/id/201/300/300",
    email: "david.kim@example.com",
    days_since_contact: 57,
    status: "overdue",
    tags: ["startup", "co-founder"],
    bio: "Co-founder of our first startup. Loves late-night brainstorming.",
    goal: 21,
    next_due_date: "2026-04-10",
  },
  {
    id: 3,
    name: "Lisa Nakamura",
    picture: "https://picsum.photos/id/1005/300/300",
    email: "lisa.nakamura@example.com",
    days_since_contact: 45,
    status: "overdue",
    tags: ["design", "tokyo"],
    bio: "Met at Tokyo Design Week 2024. Brilliant UX designer.",
    goal: 14,
    next_due_date: "2026-04-05",
  },
  {
    id: 4,
    name: "James Wright",
    picture: "https://picsum.photos/id/1009/300/300",
    email: "james.wright@example.com",
    days_since_contact: 14,
    status: "almost due",
    tags: ["hiking", "photography"],
    bio: "Hiking buddy and amateur photographer.",
    goal: 30,
    next_due_date: "2026-04-25",
  },
  {
    id: 5,
    name: "Sarah Chen",
    picture: "https://picsum.photos/id/1011/300/300",
    email: "sarah.chen@example.com",
    days_since_contact: 8,
    status: "on-track",
    tags: ["sister-in-law"],
    bio: "My sister-in-law. Always makes the best dumplings.",
    goal: 14,
    next_due_date: "2026-04-20",
  },
  {
    id: 6,
    name: "Marcus Johnson",
    picture: "https://picsum.photos/id/201/300/300",
    email: "marcus.johnson@example.com",
    days_since_contact: 22,
    status: "overdue",
    tags: ["mentor"],
    bio: "My first manager at Google. Still gives the best career advice.",
    goal: 30,
    next_due_date: "2026-04-01",
  },
  {
    id: 7,
    name: "Olivia Martinez",
    picture: "https://picsum.photos/id/1005/300/300",
    email: "olivia.martinez@example.com",
    days_since_contact: 3,
    status: "on-track",
    tags: ["yoga", "travel"],
    bio: "Yoga instructor and travel buddy from last Thailand trip.",
    goal: 14,
    next_due_date: "2026-04-18",
  },
  {
    id: 8,
    name: "Tom Baker",
    picture: "https://picsum.photos/id/64/300/300",
    email: "tom.baker@example.com",
    days_since_contact: 19,
    status: "almost due",
    tags: ["backpacking"],
    bio: "Met in Patagonia. Loves extreme adventures.",
    goal: 21,
    next_due_date: "2026-04-12",
  },
  {
    id: 9,
    name: "Aisha Patel",
    picture: "https://picsum.photos/id/1009/300/300",
    email: "aisha.patel@example.com",
    days_since_contact: 5,
    status: "on-track",
    tags: ["cousin"],
    bio: "Cousin who just moved to London. Always sends memes.",
    goal: 14,
    next_due_date: "2026-04-22",
  },
  {
    id: 10,
    name: "Ryan O'Brien",
    picture: "https://picsum.photos/id/201/300/300",
    email: "ryan.obrien@example.com",
    days_since_contact: 35,
    status: "overdue",
    tags: ["ex-colleague"],
    bio: "Old teammate from the fintech startup days.",
    goal: 30,
    next_due_date: "2026-03-28",
  },
];

export const getInteractions = () => {
  const saved = localStorage.getItem("keenkeeper-interactions");
  return saved ? JSON.parse(saved) : [];
};

export const saveInteractions = (interactions) => {
  localStorage.setItem("keenkeeper-interactions", JSON.stringify(interactions));
};

export const addInteraction = (friend, type) => {
  const interactions = getInteractions();
  const newInteraction = {
    id: Date.now(),
    friendName: friend.name,
    type,
    date: new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date()),
    title: `${type.charAt(0).toUpperCase() + type.slice(1)} with ${friend.name}`,
  };
  const updated = [newInteraction, ...interactions];
  saveInteractions(updated);
  return newInteraction;
};