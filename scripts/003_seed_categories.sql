-- Insert default categories for the book blog
INSERT INTO public.categories (name, slug, description) VALUES
  ('Fiction', 'fiction', 'Novels, short stories, and fictional works'),
  ('Non-Fiction', 'non-fiction', 'Biographies, memoirs, and factual books'),
  ('Mystery & Thriller', 'mystery-thriller', 'Suspenseful and mysterious stories'),
  ('Romance', 'romance', 'Love stories and romantic novels'),
  ('Science Fiction', 'science-fiction', 'Futuristic and speculative fiction'),
  ('Fantasy', 'fantasy', 'Magical and fantastical worlds'),
  ('Biography', 'biography', 'Life stories of real people'),
  ('Self-Help', 'self-help', 'Personal development and improvement'),
  ('History', 'history', 'Historical events and periods'),
  ('Poetry', 'poetry', 'Poems and poetic collections')
ON CONFLICT (slug) DO NOTHING;
