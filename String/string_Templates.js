/*
    Template Literals (ES6):
        syntax:
            let variableName= `text ${variable}`;
*/

let name = 'Santha' 
let age = 21

console.log(`My name is ${name}, I am ${age} year old.`);

/*
    Search Method:
        1. search()
            Syntax:
                string.search(valu)
*/

let str  = 'Santha Kumar'
console.log(str.search('Kumar'));


/*
    2.Match()
        SYNTAX:
            string.match(value)
*/

let match = 'Santha Kumar'
console.log(match.match(/a/g));


/*
    3.MatchAll()
        Syntax:
            string.matchAll(regex)
*/

let match_All = 'JavaScript'

for (let m of match_All.matchAll(/a/g)){
    console.log(m.index);
}

/*
    4.String Comparison
        Syntax:
        string1 operatoe string1
*/

let a = 'Santha'
let b = 'Santha'

console.log(a === b);

/*
    5. Converting Strings
        Syntax:
            number(string)
*/

let str1 = '100'
console.log(Number(str1));

console.log(Boolean(str1));
