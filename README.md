# Bike Collection

A simple and responsive **React Bike Collection** project that displays a collection of motorcycles in attractive cards. The project demonstrates React components, props, array mapping, inline styling, and CSS Grid.

##  Project Overview

This project contains:

* A **Header** with Royal Enfield branding and navigation links
* A **Home** component that dynamically displays bike information
* A **Footer** component
* A collection of bike data stored in the `App.jsx` file
* Responsive card-style presentation using CSS Grid
* Hover animation effects on bike cards

##  Technologies Used

* **React.js**
* **JavaScript (ES6)**
* **HTML / JSX**
* **CSS3**
* **Vite** (if the project was created using Vite)

##  Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Home.jsx
│   └── Footer.jsx
├── App.jsx
├── App.css
└── main.jsx
```

##  Components

### Header

The `Header` component contains:

* Royal Enfield logo
* Home navigation
* About navigation
* Service navigation
* Contact Us navigation

The navigation bar uses inline React styling.

### Home

The `Home` component receives bike data through props:

```jsx
<Home mydata={bikes} />
```

It uses the JavaScript `map()` method to dynamically generate a card for every bike.

Each card displays:

* Company
* Bike image
* Model
* Category
* Price

### Footer

The `Footer` component displays a copyright message:

```text
© 2026 Royal Enfield | All Rights Reserved.
```

##  Bike Data

The application currently contains bikes from brands such as:

* Yamaha
* Royal Enfield
* KTM
* Honda
* Bajaj
* TVS
* Suzuki
* BMW
* Kawasaki
* Ducati
* Harley-Davidson
* Triumph
* Hero

Each bike object contains:

```js
{
  company: "Yamaha",
  img: "image-url",
  model: "MT-15",
  category: "Naked",
  price: 169000
}
```

##  Styling

The project uses `App.css` for styling.

### Card Features

* White card background
* Rounded corners
* Box shadow
* Fixed image height
* Centered content
* Hover animation

The hover effect moves the card upward:

```css
.card:hover {
  transform: translateY(-15px);
}
```

The cards are arranged using CSS Grid:

```css
section > div {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 30px;
}
```

##  How It Works

The bike information is stored as an array in `App.jsx`.

The array is passed to the `Home` component using props:

```jsx
<Home mydata={bikes} />
```

Inside `Home`, the data is rendered using:

```jsx
props.mydata.map((data, index) => {
  return (
    <div className="card" key={index}>
      <h2>{data.company}</h2>
      <img src={data.img} alt="" />
      <h3>{data.model}</h3>
      <h3>{data.category}</h3>
      <p>Price : ₹{data.price}</p>
    </div>
  );
})
```

This makes it easy to add or remove bikes without changing the card HTML manually.

##  Features

* Dynamic bike cards
* Reusable React components
* Props-based data passing
* JavaScript array mapping
* CSS Grid layout
* Card hover animation
* External bike images
* Indian Rupee price formatting
* Simple and clean UI

##  Future Improvements

Possible improvements include:

* Add search functionality
* Add bike category filters
* Add sorting by price
* Add responsive mobile layout
* Add React Router navigation
* Add individual bike detail pages
* Add a "View Details" button
* Add dark mode
* Store bike data in an API or database
* Add animations and loading states

**Bike Collection React Project**
Built for learning and practicing React component-based development.

## video explaination link

https://drive.google.com/file/d/1PWq8Km9nlVpsOn3A-bcDI3Ud7-P34iea/view?usp=sharing