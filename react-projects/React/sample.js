/*  javascript library and framework for building user interfaces and its the single page application. React is used for handling the view layer for web and mobile apps. React also allows us to create reusable UI components. It was developed by Facebook and is maintained by Facebook and a community of individual developers and companies. React can be used as a base in the development of single-page or mobile applications. However, React is only concerned with rendering data to the DOM, and so creating React applications usually requires the use of additional libraries for state management and routing.  
*/
// React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called “components”. React has a few different kinds of components, but we’ll start with React.Component subclasses:
const username="John Doe";
export const age=45;
export const isLoggedIn=true;
export default username;
//where we use the export default keyword, we can import the value with any name we want. For example, if we have a file named sample.js that exports a default value, we can import it in another file like this:
//import anyName from './sample.js';
//console.log(anyName); // Output: John Doe
//without the export default keyword, we can import the value with the same name as the exported value. For example, if we have a file named sample.js that exports a named value, we can import it in another file like this:
//import {age,isLoggedIn} from './sample.js';
//console.log(age); // Output: 45
//console.log(isLoggedIn); // Output: true
