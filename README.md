# Frontend Mentor - Interactive Rating Component Solution

<div align="center">

![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JS](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![NEWBIE](https://img.shields.io/badge/Frontend_Mentor-NEWBIE-3DB8FF?style=for-the-badge)

</div>

![Design preview for the Interactive rating component coding challenge](./preview.jpg)

A responsive interactive rating component built as part of a Frontend Mentor challenge.

This project focuses on DOM manipulation, event delegation, interactive UI states, CSS animations, and responsive design principles.

---

## Overview

This project recreates the Interactive Rating Component design provided by Frontend Mentor.

The main objectives were:

- Semantic HTML structure
- Responsive layout
- Event delegation in JavaScript
- Dynamic UI states (hover, selected, error)
- CSS animations with keyframes
- Clean and maintainable JS logic
- Mobile-friendly interaction patterns

---

## Challenges Faced

### Building Interactive Rating Logic with Event Delegation

Instead of attaching listeners to each rating element, I used event delegation:

```js
rateOps.addEventListener("click", (e) => {
  const span = e.target;

  if (!span.matches("span")) return;

  const currentValue = Number(span.textContent);

  if (selectedValue === currentValue) {
    selectedValue = 0;
  } else {
    selectedValue = currentValue;
  }

  spans.forEach((span) => {
    const value = Number(span.textContent);

    if (value <= selectedValue) {
      span.classList.add("selected");
    } else {
      span.classList.remove("selected");
    }
  });
});
```

Instead of relying only on `closest()`, a safer validation was used:

```js
if (!span.matches("span")) return;
```

### Managing Selected State Cleanly

A global variable was used to track the current rating:

```js
let selectedValue = 0;
```

This variable was placed outside the event listener so the state persists across interactions.

A key behavior was allowing toggle selection:

```js
if (selectedValue === currentValue) {
  selectedValue = 0;
}
```

This allows the user to deselect the same rating by clicking it again.

### Updating Text Content Dynamically

To display the selected rating, template literals were used:

```js
selection.textContent = `${selectedValue} out of 5`;
```

### Error Handling with Shake Animation

If the user tries to submit without selecting a rating, an error state is triggered:

```js
submitBtn.addEventListener("click", () => {
  if (selectedValue === 0) {
    spans.forEach((span) => {
      span.classList.add("error");

      setTimeout(() => {
        span.classList.remove("error");
      }, 350);
    });

    return;
  }

  // success state logic here
});
```

### CSS Animations with Keyframes

A shake animation was implemented using `@keyframes`:

```css
@keyframes shake {
  0% { transform: translateX(0); }
  20% { transform: translateX(-4px); }
  40% { transform: translateX(4px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
  100% { transform: translateX(0); }
}
```

Used in the error state:

```css
.error {
  background-color: red;
  color: white;
  animation: shake 0.35s ease;
}
```

### Hover and Active Rating Behavior

The rating system behaves like this:

- Hover highlights all ratings up to the hovered value (orange state)
- Click locks selection (white state)
- Clicking the same rating again resets selection
- Selecting a higher rating updates state
- Selecting a lower rating updates state
- Submitting without selection triggers shake + error state

### Preventing Invalid Event Targets

To avoid triggering logic on the container:

```js
if (!span.matches("span")) return;
```

This ensures only valid rating elements are processed.

### Layout and Styling Techniques Used

**Aspect Ratio for Circular Buttons**

```css
.rate-options span {
  aspect-ratio: 1;
  width: 3.5rem;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
}
```

**Smooth Transitions**

```css
.rate-options span {
  transition: background-color 0.25s ease, color 0.25s ease;
}
```

---

## Built With

- HTML5
- CSS3
- JavaScript (ES6+)
- Flexbox
- CSS Custom Properties
- CSS Keyframes Animation
- Event Delegation
- Responsive Design

## What I Learned

Through this project I improved my understanding of:

- Event delegation and `matches()`
- Managing UI state with variables
- Dynamic DOM manipulation
- Hover vs click interaction patterns
- CSS `aspect-ratio`
- Creating shake animations with keyframes
- UX validation feedback patterns
- Building interactive rating systems

## Future Improvements

- Add keyboard navigation support
- Improve animation smoothness
- Refactor logic into reusable functions
- Explore component-based structure
- Enhance accessibility (ARIA states)

## Author

- Frontend Mentor - [@juansanchezzzzz](https://www.frontendmentor.io/profile/juansanchezzzzz)
- GitHub - [@juansanchezzzzz](https://github.com/juansanchezzzzz)