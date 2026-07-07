/**
 * Book data for the landing page.
 * Each entry includes a title, author, description, and cover image URL.
 */
export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  imageUrl: string;
}

export const books: Book[] = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    description:
      "A thought-provoking tale about life's infinite possibilities and the paths we never took.",
    imageUrl:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
  },
  {
    id: "2",
    title: "Project Hail Mary",
    author: "Andy Weir",
    description:
      "A lone astronaut races against time to save humanity in this gripping sci-fi adventure.",
    imageUrl:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
  },
  {
    id: "3",
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "A practical guide to building good habits and breaking bad ones, one small step at a time.",
    imageUrl:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
  },
];
