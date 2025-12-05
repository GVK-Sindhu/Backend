import express from 'express';
const app = express();
const PORT = 7007;

app.get('/', (req, res) => {
    res.status(200).send('Hello, this is from backend');
}   );

app.get('/users', (req, res) => {
    res.status(200).json({ message: 'Welcome to the users page' });
});             

app.use((req, res) => {
    res.status(404).send('404 Not Found');
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});