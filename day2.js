var values = "2157315-2351307,9277418835-9277548385,4316210399-4316270469,5108-10166,872858020-872881548,537939-575851,712-1001,326613-416466,53866-90153,907856-1011878,145-267,806649-874324,6161532344-6161720341,1-19,543444404-543597493,35316486-35418695,20-38,84775309-84908167,197736-309460,112892-187377,336-552,4789179-4964962,726183-793532,595834-656619,1838-3473,3529-5102,48-84,92914229-92940627,65847714-65945664,64090783-64286175,419838-474093,85-113,34939-52753,14849-30381";


//var values = "11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124";


var rslt=0;

const allEqual = arr => arr.every(val => val === arr[0]);

function isinvalidd(nb){  //nb[0]->nb[lgth-1];
  var lgth = nb.length;
  var min=0;
  if(lgth%2==1){
    //odd
    min=1;
  }else{
    //even
    min=0;
  }
  //console.log(lgth);
  for (let i = lgth-1; i >= min; i--) {
    
    //we go through possible lengths of substrings
    if(lgth%i==0){
      let strs= [];
      //we can divide length by current number, which means it is divisible by it
      //console.log(i);
      for (let j = 0; j <lgth/i; j++) {
        strs.push(nb.substring(j*i,i+j*i));
      }
      if(allEqual(strs)){
        //we need to count the id into the result
        //console.log(strs + "/-/" +allEqual(strs));
        rslt+=parseInt(nb);
        return;
      }
      
    }
    
  }
}
//isinvalidd("99");

var tmp = values.split(",");
//console.log(tmp);
for(var oo in tmp){
  var tmpp = tmp[oo].split("-");
  var begin = parseInt(tmpp[0]);
  var end = (tmpp[1]);
  for (let i = begin; i <= end; i++) {
   //console.log(i);
    isinvalidd(i.toString());
  }
}
console.log(rslt);
