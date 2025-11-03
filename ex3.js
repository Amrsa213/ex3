let x = [1,2,0,0,4,0] ;
console.log(ch(x));
function ch(b) {      // function receives a number and checks if the  number is prime 
let count=0;
for (let i =0 ; i< b.length ; i++) 

  b[i] == 0  && count++ ; 

  return count ;


}