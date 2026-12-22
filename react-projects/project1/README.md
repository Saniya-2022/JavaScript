# Job Card React Project

This project demonstrates React components and props using Vite. It displays six reusable job cards in a three-column grid.

## Output

![Job card project output](./public/job-card-output.png)

## React Concepts Used

### Component

A component is a reusable part of a React interface. This project uses a `Card` component to create each job card.

The component is defined in [jobcard.jsx](./src/Components/jobcard.jsx). It contains the card layout, company image, job title, job type, price, and buttons.

### Props

Props are used to pass data from a parent component to a child component. The `App` component passes values to the reusable `Card` component.

Example:

```jsx
<Card
  img="company-image-url"
  compname="Amazon"
  role="Senior UI/UX Designer"
  price="$120/hr"
/>
```

The `Card` component receives these values through `props`:

| Prop | Description | Example |
| --- | --- | --- |
| `img` | Company logo URL | Amazon or Google logo |
| `compname` | Company name | `"Amazon"` |
| `role` | Job or designer role | `"Senior UI/UX Designer"` |
| `price` | Salary or hourly rate | `"$120/hr"` |

Inside `jobcard.jsx`, props are displayed using JSX:

```jsx
<img src={props.img} alt={props.compname} />
<h3>{props.compname}</h3>
<h2>{props.role}</h2>
<h1>{props.price}</h1>
```

## Project Structure

```text
project1/
|-- public/
|   |-- job-card-output.png
|-- src/
|   |-- Components/
|   |   |-- jobcard.jsx
|   |-- App.jsx
|   |-- App.css
|   |-- main.jsx
|-- package.json
|-- README.md
```

## How Components and Props Work

1. `App.jsx` acts as the parent component.
2. The parent sends company data to `Card` using props.
3. `jobcard.jsx` acts as the child component.
4. The child reads the props and returns the card JSX.
5. React creates a separate card for each set of prop values.

## Run the Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```
