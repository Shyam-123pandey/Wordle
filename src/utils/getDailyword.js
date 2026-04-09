import { WORDS } from "../data/word";

function getDailyword(){
    const startdate = new Date('2024-01-01')
    const today =  new Date();

    //normalize hour
    startdate.setHours(0,0,0,0);
    today.setHours(0,0,0,0);

    const difftime = today - startdate;
    const daydiff = Math.floor(difftime / (1000 * 60 * 60 * 24)); // why 1000 ? because difftime is in milliseconds, we need to convert it to days

    const index = daydiff % WORDS.length; // to loop through the words array

    return WORDS[index];
}

export default getDailyword;    