# Results Summary Component

## Table of contents

- [Overview](#overview)
- [The challenge](#the-challenge)
- [Screenshot](#screenshot)
- [Links](#links)
- [My process](#my-process)
- [Built with](#built-with)
- [What I learned](#what-i-learned)
- [Most Challenging Part of the Project](#most-challenging-part-of-the-project)
- [What I Would Try Next](#what-i-would-try-next)
- [Continued development](#continued-development)
- [Useful resources](#useful-resources)
- [AI Collaboration](#ai-collaboration)
- [Author](#author)

# Frontend Mentor - Results summary Component

## Overview

This is an HTML / CSS only project, but there was also a provided JSON file for the test results to practice working with data fetching. This project consists of a single card that holds side-by-side component views. On one side we have a Results view that contains a user's results to a cognition test, and on the other side we have a Summary component that holds the user's scores for each specific cognition, as well as a continue button. Since this is a practice project, there's no actual interactivity.

## The challenge

The challenge was to build out this results component using React components, and getting it to look as close to the design as possible by using the Figma designs provided in the project folder.

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size

- See hover and focus states for all interactive elements on the page

- BONUS: Use the local JSON data to dynamically populate the content

## Screenshot

![Design preview for the Results Summary Component coding challenge](./assets/images/screenshot.png)

## Links

- Solution URL: [Check out my solution here!](https://github.com/ETPTrades/Results-Summary-Component)
- Live Site URL: [Check out the live site here!](https://etptrades.github.io/Results-Summary-Component/)

## My process

Before I do any coding I look at the design and see how I might go about putting it together. Since this was my very first React project, the goal was to build using components. From there I asked myself how many components do I see in the design, and where would I place them. Whenever I saw a component that had the same basic structure to it, I would think "loop", or since this is React, ".map()". Once I had gotten my ideas onto paper it was time to begin.

As always I prefer to get the HMTL onto the page first; get the basic structure going so I have an outline to work with. However, since this is a React project, the first step was to get the basic structure of each component onto the page first.

Once I had all of the components I needed, it was time for some styling. I styled the application using a mobile-first approach, and once that was complete I created the media queries to style for tablet and desktop designs.

For starters, I hard coded the information so I could see how the content of the page would look first, then after everything was looking good, I removed the hard coded information and used the data in the data.json file to dynamically populate the UI.

After that was completed and everything was working properly, I did some fine tuning to the styles, did some clean up(got rid of repetitive and unnecessary code), and with that my project was completed.

## Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- React
- Fetch API

## What I learned

Even though this project left me with more questions than answers, there was one thing I did learn:

- Passing Expressions into className: In my Cognition container, I needed to accomplish a couple of things:

1: Needed to add base container styles to each cognition component

2: Needed to add specific styles to each container via ".map()" method which was implimented in the Summary component.

What I learned here was that you could add expressions into the "className" value. The reason this was necessary was because for each Cognition component, I needed the same base styles, plus the specific styles.
In my App.css file, I created specific selectors to hold the color, as well as the background color for each. But in order to access them, I needed to access the class from the App.css file, and the category property from data.json.

(use code snippets)

```
className={`cognition__container cognition__container-${category.toLowerCase()}`}
```

If you're still confused, feel free to check out the data.json file, as well as my components file for a more in depth look.

On a more general level, this was my first time building a project using components, so the whole import / export approach was very tricky to start. After reviewing the basics of the two, I was able to get the hang of it.

## Most Challenging Part of the Project

Actual project deployment aside(this was a whole thing in itself), I would have to say the most challenging part of this project was fetching the data using useEffect(). In a previous project I had fetched data in a JS file, but in this react project, I needed to fetch the data using useEffect, and store it in state. I can't really get too into this process because this is my first time using useEffect, so it was definitely a challenge. I am however looking forward to using these two hooks(useEffect, useState) in future projects.

## What I Would Try Next

Before my next react project, I'm going to do my homework on useState and useEffect to gain more of an understanding of how they work, and why they're necessary. This is going to be part of my preperation for my next project. What I would like to try next is to use these two hooks with less help from AI. This time around, AI held my hand through the entire useEffect syntax, and I still don't fully understand it. For the next round, I hope to have just a bit more of an understanding of how these two hooks work and when to use them.

## Continued development

This is just the first of MANY React projects that I'll be building. My goal is to become a React developer, so moving forward I'll be tackling all front-end mentor projects that are React based. Up until this point I've only been creating the front-end UI part of applications, but this coming year I'll be learning about backend engineering, and once we get that going I'll be adding that back end functionality to my projects moving forward.

## Useful Resources

[How to Fetch Data](https://dev.to/paperbyte/async-await-vs-fetchthen-20oe)

[React Quick Start](https://react.dev/learn)

This was an article I've read several times from start to finish. These front-end mentor projects have now move beyond simple web design, and have now incorporated more advanced functionality into these projects, such as data fetching. When I'm learning something new, it's crucial that I re-visit topics and exercises to really cement the knowledge and skill, and this was a key resource that I used to do just that. I am of course no "data fetching expert". just yet, but I will be.

Since my primary focus is becoming an expert in React, the React documentation is like the bible of web development for me right now. It has everything I could ever need for more in depth knowledge; from state and hooks, to more advanced topics like queueing state updates. For me, this is required reading from here on out.

## AI Collaboration

Not a whole lot of AI used in my projects just yet. My main focus it to learn the ins and outs of web development by building projects free-hand from the ground up, and that's what I'll continue to do for the next couple of projects. I did however use the built-in chat in vscode. I use this chat to ask questions when I get stuck, or I'm not sure about how to write a code block. The way I go about using it is I'll have an idea, I'll make the first attempt on my own, and if it fails, I'll try again until I have no more ideas left to try. That's when I'll ask the AI chat where I'm going wrong. For the most part I'll simply ask it to put my on the right track, rather than having it give me the answer, because then you don't learn. For me, AI is just a tutor right now, not the solution to completing my projects.

## Author

- Frontend Mentor - [@ETPTrades](https://www.frontendmentor.io/profile/ETPTrades)
