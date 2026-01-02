const guests = ["ANTONY", "CICERO", "CASSIUS", "CLEOPATRA"];

guests.unshift("BRUTUS");

//Q1: You can verify that "BRUTUS" was added by using guests[0];, .includes("BRUTUS");, or console.log("guests");

guests.push("AUGUSTUS", "LUCIA");

guests.includes("SPARTACUS");

//Q2: The value would be -1

guests.splice(3,1);

const specialGuests = guests.slice(0,3);

const honoredGuests = guests.slice(0, 1);

const otherGuests = guests.slice(1);

otherGuests.sort();

const sortedGuests = honoredGuests.concat(otherGuests);