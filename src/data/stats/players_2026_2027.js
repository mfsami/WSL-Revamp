const p = (name, team, goals = 0, assists = 0, yellowCards = 0) => ({
  name,
  team,
  goals,
  assists,
  yellowCards,
  redCards: 0,
  cleanSheets: 0,
  GA: 0,
});

export const players20262027 = [
  // SADDAM FC
  p("Youssef Mesh", "SADDAM FC", 3, 2),
  p("Hussam", "SADDAM FC", 5, 2),
  p("Mosaab Jomha", "SADDAM FC"),
  p("Rehan Khadri", "SADDAM FC"),
  p("Sohaib Khadri", "SADDAM FC", 0, 1),
  p("Salman Zafar", "SADDAM FC"),

  // DABEAST FC
  p("Zakariya Assaf", "DABEAST FC", 3, 1),
  p("Ahmed Assaf", "DABEAST FC", 2, 4),
  p("Omar Assaf", "DABEAST FC", 0, 2),
  p("Sary Haymour", "DABEAST FC", 5, 0),
  p("Ahmed K Tarabain", "DABEAST FC"),
  p("Adam Zahwee", "DABEAST FC"),

  // VALVERDE FC
  p("Adnan El-tawil", "VALVERDE FC"),
  p("Mohammad Sheikh", "VALVERDE FC", 2, 3),
  p("Hamza Moussa", "VALVERDE FC"),
  p("Hadi El-tayan", "VALVERDE FC", 3, 0),
  p("Adnan Shaben", "VALVERDE FC", 1, 0),
  p("Ayman Arman", "VALVERDE FC"),

  // COLE WORLD FC
  p("Rayyan Islam", "COLE WORLD FC", 2, 1),
  p("Adam Deeb", "COLE WORLD FC", 3, 2),
  p("Mohamed Elmestiri", "COLE WORLD FC", 2, 2),
  p("Khalid Shaheen", "COLE WORLD FC", 1, 0),
  p("Adam Tanouti", "COLE WORLD FC"),
  p("Mohammed Handous", "COLE WORLD FC"),

  // SOCCER SKILLERZ
  p("Tariq Assaf", "SOCCER SKILLERZ", 0, 1),
  p("Abdelrahman Ebeid", "SOCCER SKILLERZ", 2, 1),
  p("Jamal Assaf", "SOCCER SKILLERZ", 2, 2),
  p("Adnan El-Tayan", "SOCCER SKILLERZ"),
  p("Tarek El-tayan", "SOCCER SKILLERZ"),
  p("Abdulhakeem Zahwee", "SOCCER SKILLERZ", 0, 0, 1),

  // MANSAF FC
  p("Aref El-tawil", "MANSAF FC", 0, 1),
  p("Mohamed Mouallem", "MANSAF FC", 1, 2),
  p("Ayub Embaya", "MANSAF FC", 2, 0),
  p("Zahruddin Mahfud", "MANSAF FC"),
  p("Salih Demirkol", "MANSAF FC"),
  p("Yazan Al Maani", "MANSAF FC"),
];
