1---
JSX (JavaScript XML) is a syntax extension for JavaScript used in React to write HTML-like code inside JavaScript.

2--
Props (Properties)

Used to pass data from parent component to child component

Props are read-only (cannot be changed) inside the child component.

State

Used to store data that can change inside a component

State is mutable (can be updated) using React hooks like

3--
useState is a React Hook used to add and manage state in functional components.

It returns two things:

The current state value

A function to update the state

When the state changes, React re-renders the component to update the UI.

4---
State can be shared using Lifting State Up.
5--
Event handling in React is done using camelCase event names and JavaScript functions.

Examples of events:

onClick

onChange

onSubmit

When an event occurs (like clicking a button), a function is called to handle the action.

