# Steam Manifest Downloader

A modern Next.js web application for downloading Steam game manifests from the ManifestHub repository.

## Features

- Clean, modern UI with Steam-inspired design
- Real-time App ID validation
- Automatic manifest download
- Error handling for invalid App IDs
- Responsive design
- Loading states and user feedback

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. Enter a Steam App ID (you can find this in the Steam store URL)
2. Click "Download Manifest" 
3. The manifest will be downloaded as a ZIP file if it exists
4. If the App ID doesn't exist, you'll get an error message

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Axios for HTTP requests

## API Endpoint

The application uses the ManifestHub repository:
`https://codeload.github.com/SteamAutoCracks/ManifestHub/zip/refs/heads/{appid}`
