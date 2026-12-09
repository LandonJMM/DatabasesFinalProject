Info:
  - Author: Landon MacDonald
  - Student ID: 101273035
  - Video Link: https://youtu.be/QaPAuoWwRE0

Requirements:
  - nodejs and npm needs to be installed on your device 
    - Run 'sudo apt install nodejs npm' if on ubuntu
    - If on windows or mac got the go to the distributals websites and download the latest versions

Setup: (do all the following in the 'DatabasesFinalProject' directory)
  1. In postgres create a 'fitnesClub' database by running 'createdb fitnesclub'
  2. Make a '.env' file
    1. Create a "DATABASE_URL" variable with the following format:
      'DATABASE_URL=postgresql://<user>:<password>@<host>:<port>/<database>'
    2. if you are using running postgres localy and using the defult db name use:
      'DATABASE_URL=postgresql://<user>:<password>@localhost:5432/fitnesclub'
    3. In either case fill in the user and password with one that has permitions for the specified db
  3. Add 'SESSION_SECRET=' to the .env file with a large random number
  4. Run 'npm install'
  5. Run 'npx drizzle-kit push' this will update the db with the table in 'schema.ts'

Running the code: (do the following in the 'DatabasesA3Q2' directory)
  1. Run 'npx tsx app/server.ts'
  2. Go to 'localhost:3000'
    - from here you can create a new member or login as a trainer/admin (if you created one)
