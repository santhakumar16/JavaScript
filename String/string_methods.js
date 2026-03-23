/*
    length
        Syntax:
            string.length
*/

let str = 'Santha'
console.log(str.length);

/*
    charAt()
        Syntax:
            string.charAt(index)
*/

let str1 = 'Santha'
console.log(str1.charAt(3));

/*
    charCodeAt()
        Syntax:
            string.charCodeAt(index)
*/
let str2 = 'SAntha'
console.log(str2.charCodeAt(1));

/*
    indexOf()
        Syntax:
            string.indexof()
*/

let str3 = 'Santha'

console.log(str3.indexOf('a'));


/*
    lastIndexOf()
        Syntax:
            lastIndexOf()
*/

let str4 = 'Santha Kumar'

console.log(str4.lastIndexOf('a'));

/*
    substring()
        Syntax:
            string.substring(start,end)
*/

let str5 = 'Santha Kumar'

console.log(str5.substring(0,6));

/*
    slice
        Syntax:
            string.slice(start,end)
*/

let str6 = 'Santha Kumar'

console.log(str6.slice(7));

//Another Example: Merge Two methods (Slice & substring)
let strr = 'Santha Kumar'

let res = strr.substring(0,6) + strr.slice(6)

console.log(res);

/*
    replace()
        Syntax:
            string.replace(oldValue,newValue)
*/

let str_repl = 'Santha Kumar'

console.log(str_repl.replace('Kumar','SK'));

/*
    split()
        Syntax:
            string.split(separator)
*/

let str_spt = 'Santha Kumar'

console.log(str_spt.split(" "));


/*
    toLowerCase()
        Syntax:
            string.toLowerCase()
*/

let str_lwr = 'SANTHA'
console.log(str_lwr.toLowerCase());


/*
    toUpperCase()
        Syntax:
            string.toUpperCase()
*/

let str_up = 'santha'
console.log(str_up.toUpperCase());

/*
    trim()
        Syntax:
            string.trim()
*/

let str_trim = ' Santha '
console.log(str_trim.trim());

/*
    startsWith()
        Syntax:
            string.startsWith(value)
*/


let str_st = "Hello World";

console.log(str_st.startsWith("Hello"));

/*
    endWwith()
        Syntax:
            string.endsWith(value)
*/

let str_end = "Hello World";

console.log(str_end.endsWith("World"));


/*
    includes() 
        Syntax:
            string.includes(value)
*/

let str_inc = "Hello World";

console.log(str_inc.includes("World"));


