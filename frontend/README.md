# IoT Monitoring Dashboard

## Decisions

- The application was initialized with Vite using the react-ts template
  - this template configures the project with typescript to ensure type safety
- for HTTP requests, the `axios` package was installed, it also supports typescript, the request and response types can be defined
- added `bootstrap` library for a consistent and responsive designe
- for styles I configured scss
- `react-router-dom` is used for rooting
- the app uses hash router because both the backend and frontend has a `/sensors` and `/alerts` paths, which can collide when using browser router

## Mocked endpoints

- GET /sensors not implemented, mock data is used. Expected data: List of [Sensor](./src/types/sensor.ts)
- GET /alerts is not implemented, mock data is returned. Expected data: List of [Alert](./src/types/alert.ts)

## How to run

- run the backend as described in the [TASK.md](./TASK.md)
- run `npm install` to install the dependencies, you will need node.js for this (I used v26, the latest LTS version)
- run `npm run dev` if you want to run the development server
- to try the production build run `npm run build` and copy the content of the dist folder to the backend's resources/static folder (you need to create the static folder)
  - alternatively you can deploy it to a webserver, but pay attention to configure a proxy that sends the API requests to the backend or chenge the `BASE_URL` in [endpoints.ts](./src/api/endpoints.ts) to the backend's address and configure CORS on the backend
- run `npm test` to run the tests

## Improvement possibilities

- refreshing data
  - instead of polling server sent events is a good alternative, the connection with the backend stays open and the backend can push updates in real time
  - if the system will be extended with two way real time communication in the future, then websockets can be a better option instead of websockets
- instead of defining the APIs manually, OpenAPI is a good way to create an API documentation and generate server and client syde code from it. This improves consistency between the frontend and backend implementation and reduces development time
- I implemented the backend in a way that it returns error codes, the frontend can look up human readable messages to these. The backend returns an error description too, but this can't be translated for the clients language. The code helps translating the errors if the app has multiple languages in the future. 
