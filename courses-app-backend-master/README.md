## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

# Swagger

## Run Swagger UI

1. Pull the backend project and install dependencies

```bash
$ npm install
```

2. Execute the following command into the terminal

```bash
$ npm run start
```

3. Go to http://localhost:4000/api in your browser to see Swagger UI

## Authorization

1. Choose any user from the _bd -> users.json_ file and pass this user data into _Auth -> /login_ method into the swagger. And then execute it

![Login](assets/img/login.png?raw=true 'Login')

2. Copy result token from the response (token after _Barier_)

![Token](assets/img/token.png?raw=true 'Token')

3. Click on the _Authorize_ button at the top of the page. Paste the token from the previous step to the _value_ input and click the _Authorize_ button

![Auth](assets/img/auth.png?raw=true 'Auth')
