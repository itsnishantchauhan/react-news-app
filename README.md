# React News App

A responsive news application built with React that lets users browse the latest news, explore categories, and search for articles.

## Live Demo

[View the live app](https://react-news-app-gilt-chi.vercel.app/)

## Features

- Browse the latest news articles.
- Explore news by category: Business, Entertainment, General, Health, Science, Sports, and Technology.
- Search for news with a 500ms debounce.
- View article titles, descriptions, and thumbnail images.
- Open the full article on The Guardian website using the Read More button.
- Loading indicator while news is being fetched.
- Responsive layout for different screen sizes.

## Tech Stack

- React 19
- Vite
- JavaScript
- Tailwind CSS 4
- DaisyUI
- Axios
- React Context API
- The Guardian Open Platform API
- Vercel Serverless Functions

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/itsnishantchauhan/react-news-app.git
   ```

2. Open the project folder:

   ```bash
   cd react-news-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Vite development server:

   ```bash
   npm run dev
   ```

## API Configuration

This project uses The Guardian Open Platform API through the `/api/guardian` serverless function.

Add your Guardian API key as the `GUARDIAN_API_KEY` environment variable in your Vercel project settings before deploying. The API key is kept on the server side and is not exposed in the frontend.

## Repository

[GitHub Repository](https://github.com/itsnishantchauhan/react-news-app)
