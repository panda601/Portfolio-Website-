/**
 * Supabase Configuration File
 * 
 * Contains the public endpoints for the database connection.
 * Row Level Security (RLS) is active on the database, allowing only INSERT privileges
 * for public anonymous traffic. This key is safe to be exposed on the client side.
 */
const SUPABASE_CONFIG = {
  URL: "https://oweelasrfklrehuynzpc.supabase.co",
  ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93ZWVsYXNyZmtscmVodXluenBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM5MzA3MDYsImV4cCI6MjA5OTUwNjcwNn0.bo6E2vkylXyA5rFUsuypxtSTVXzduNtipBsbCKgde18"
};
