export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const endpoint = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts(limit = 5): Promise<Post[]> {
  const response = await fetch(`${endpoint}?_limit=${limit}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Failed to load posts");
  }

  return response.json();
}

export async function getPost(id: string | number): Promise<Post> {
  const url = `${endpoint}/${id}`;

  const response = await fetch(url, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Failed to load post");
  }

  return response.json();
}
