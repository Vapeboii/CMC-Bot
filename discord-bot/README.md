# Discord Bot for Payout Management

This project is a Discord bot that allows users to input money into a database and retrieve their payout information from a Google Sheet. It supports multiple commands and is designed to be easily extensible for adding new commands.

## Features

- Input money into a database.
- Retrieve payout information from a Google Sheet.
- Multiple commands for different functionalities.
- Easy addition of new commands for different users.

## Project Structure

```
discord-bot
├── src
│   ├── index.js          # Entry point of the Discord bot
│   ├── commands          # Directory for command modules
│   │   ├── payout.js     # Command to retrieve payout information
│   │   └── addmoney.js   # Command to add money to the database
│   ├── database          # Directory for database management
│   │   └── db.js        # Database connection and operations
│   ├── googleSheets      # Directory for Google Sheets interactions
│   │   └── sheets.js     # Functions to read/write Google Sheets
│   └── config.js         # Configuration settings for the bot
├── package.json          # npm configuration file
├── .env                  # Environment variables for sensitive information
└── README.md             # Project documentation
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd discord-bot
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add your bot token and database credentials:
   ```
   DISCORD_TOKEN=your_bot_token
   DATABASE_URL=your_database_url
   GOOGLE_SHEET_ID=your_google_sheet_id
   GOOGLE_SHEET_API_KEY=your_google_sheet_api_key
   ```

4. Run the bot:
   ```
   npm start
   ```

## Command Usage

- **Add Money**: Users can add money to their account using the command:
  ```
  !addmoney <amount>
  ```

- **Check Payout**: Users can check their payout using the command:
  ```
  !payout
  ```

## Contribution Guidelines

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Make your changes and commit them.
4. Push to your branch and create a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for details.