# URL Shortener with QR Code Generation and Text Sharing

A backend application built with JavaScript, Node.js, Express.js,
and MongoDB. It uses the nanoid package to generate short codes
and a Node.js QR code generation library to create QR codes.

Users can shorten long URLs, generate downloadable QR codes,
and share text of up to 3,000 characters through a single short link.

## Features

### URL Shortening
- Convert long URLs into short links.
- Store original URLs and their short codes in MongoDB.
- Redirect users from short links to the original URLs.
- Return a 404 response for unknown short codes.

### QR Code Generation
- Generate QR codes for URLs using a Node.js library.
- Download generated QR codes.

### Text Sharing
- Submit text of up to 3,000 characters.
- Generate a short link to share the submitted text.
- Access the shared text through its short link.

### Database and Error Handling
- Use a MongoDB unique index to prevent duplicate short-code entries.
- Handle duplicate-key errors in the backend.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| JavaScript | Application programming language |
| Node.js | Backend runtime |
| Express.js | Routing, middleware, and API endpoints |
| MongoDB | Data storage |
| EJS | Page templating |
| nanoid | Short-code generation |
| QR code generation library | QR code creation |

## How It Works

### Shortening a URL

1. A user submits a long URL.
2. The backend generates a short code using nanoid.
3. The application stores the original URL and short code in MongoDB.
4. The user receives a short link.
5. When someone opens the short link, Express.js handles the request.
6. The backend looks up the short code in MongoDB and redirects
   the visitor to the original URL.
7. If the short code is not found, the application returns a
   404 response.

### Generating a QR Code

The application uses a Node.js QR code generation library to
create a QR code for a URL. Users can download the generated
QR code.

### Sharing Text

A user submits text of up to 3,000 characters. The application
stores the text and provides a short link that can be shared
with others to access it.

## My Contribution

I developed the backend functionality using JavaScript, Node.js,
Express.js, and MongoDB.

My work included:
- Implementing API routes and URL redirection.
- Integrating MongoDB for data storage.
- Generating short codes using nanoid.
- Integrating a QR code generation library.
- Implementing the text-sharing feature.
- Adding a unique index and handling duplicate-key errors.
- Returning 404 responses for unknown short codes.

The frontend interface was generated with AI assistance.
My frontend knowledge includes basic HTML and EJS templating.

## Running the Project Locally

### Prerequisites

- Node.js and npm installed.
- Access to a MongoDB database.

### Setup

1. Clone this repository or download and extract its ZIP file.

2. Open the project folder in VS Code.

3. Open a terminal in the root folder containing package.json.

4. Install the dependencies:

   ```bash
   npm install
   ```

5. Create a .env file in the project root.

6. Add the environment variables required by the application.
   Use the exact variable names referenced in the source code
   and configure your own MongoDB connection.

7. Start the application using the startup command configured
   in package.json, or run its entry file.

8. Open the local address and port configured by the application.

## Environment Variables and Dependencies

The .env file and node_modules folder are intentionally excluded
from this repository through .gitignore.

- Create your own .env file when running the project.
- Install dependencies using npm install.
- Keep passwords, API keys, and database credentials out of
  source code and Git history.
- package.json and package-lock.json are included to describe
  and install the project's dependencies.
