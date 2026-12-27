# Cognexa AI

Cognexa AI is a full-stack web app for chatting with Gemini and generating images with ImageKit. Users can revisit saved conversations, search their chat history, and choose which generated images to share in the community gallery.

## Features

- Register and sign in with an email address and password.
- Start, search, and delete conversations. Text replies support Markdown and syntax-highlighted code.
- Switch between text and image generation in the same conversation.
- Publish individual images to the gallery or keep them out of the public feed.
- Check the remaining daily allowance in the sidebar and switch between light and dark themes.

## Daily usage

Each account receives **20 credits per day**, resetting at **00:00 UTC**. A text reply costs **1 credit** and an image costs **2 credits**. For example, six text replies and seven images use the full allowance.

The server stores the remaining balance and quota date in MongoDB. On the first profile or generation request of a new UTC day, it resets the balance to 20. Unused credits do not roll over. An atomic reservation prevents simultaneous requests from spending the same credits. If generation or saving the conversation fails, the server refunds the reservation for that day.

## Technology

| Layer | Tools |
| --- | --- |
| Frontend (`client/`) | React, Vite, Tailwind CSS, React Router, Axios |
| Backend (`server/`) | Node.js, Express, MongoDB, Mongoose |
| Authentication | JSON Web Tokens and bcryptjs |
| AI and media | Gemini through the OpenAI-compatible SDK, ImageKit generation and uploads through `@imagekit/nodejs` |

## Local setup

Use [Node.js](https://nodejs.org/en/download/) 22.12 or newer with npm. You will need a running MongoDB instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register), a [Gemini API key](https://ai.google.dev/), and an [ImageKit account](https://imagekit.io) with image generation and uploads available.

### 1. Configure the environment

From the project root, copy [server/.env.example](server/.env.example) to `server/.env` and [client/.env.example](client/.env.example) to `client/.env`. Keep any existing local files. Replace the placeholders, including the angle brackets, with your own values.

| File | Variable | Value |
| --- | --- | --- |
| Server | `PORT` | Use `3000` locally or omit this line to use the default. |
| Server | `MONGODB_URI` | MongoDB connection string. The app uses the `cognexa-ai` database. For local MongoDB use `mongodb://127.0.0.1:27017`. |
| Server | `JWT_SECRET` | A strong random secret unique to this deployment. |
| Server | `GEMINI_API_KEY` | Your Gemini API key. |
| Server | `GEMINI_MODEL` | A text model ID available to your Gemini account. |
| Server | `IMAGEKIT_PRIVATE_KEY` | Your ImageKit private API key. |
| Server | `IMAGEKIT_URL_ENDPOINT` | Your ImageKit delivery endpoint without a trailing slash. |
| Client | `VITE_SERVER_URL` | Backend origin, normally `http://localhost:3000`. Omit the trailing slash and `/api`. |

Only the backend origin belongs in the client configuration. Vite embeds client variables in the browser build. Keep credentials in the server environment and commit only the example files.

### 2. Start the server

In a terminal at the project root, run

```sh
cd server
npm ci
npm start
```

For automatic restarts during development, use `npm run server` in place of `npm start`. Check the terminal for `Database connected`. With the default port, [the API root](http://localhost:3000/) should display `Server is Live!`.

### 3. Start the frontend

Leave the server running. Open another terminal at the project root and run

```sh
cd client
npm ci
npm run dev
```

Open the URL printed by Vite, create an account, and start a chat. The **Daily Usage** bar shows how many credits remain.

## Production build and deployment

Run `npm run build` in `client/` to generate `client/dist/`. Use `npm run preview` to check the build locally.

For Vercel, deploy `server/` and `client/` as separate projects using their included `vercel.json` files. Deploy the server first with its environment variables configured. Set `VITE_SERVER_URL` to the deployed server origin before building the client. Rebuild the frontend if that origin changes.
