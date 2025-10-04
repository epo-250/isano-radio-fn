# Stream Configuration

## Environment Variables

Create a `.env.local` file in the frontend directory with the following variables:

```bash
# Stream URL
NEXT_PUBLIC_STREAM_URL=https://fire.doscast.com/8028/stream

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Features

- **Automatic Stream Detection**: Checks stream availability on page load
- **Simple UI**: Gray button when offline, yellow when online
- **Periodic Checks**: Checks stream availability every 30 seconds when not playing
