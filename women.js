const women = [
  {
    "name": "Marie Curie",
    "category": "Science",
    "origin": "Poland / France",
    "years": "1867–1934",
    "role": "Physicist and chemist",
    "bio": "A pioneering scientist whose research on radioactivity transformed modern physics and medicine. She became the first woman to win a Nobel Prize and remains the only person awarded Nobel Prizes in two different scientific fields."
  },
  {
    "name": "Katherine Johnson",
    "category": "Science",
    "origin": "United States",
    "years": "1918–2020",
    "role": "Mathematician",
    "bio": "Her precise calculations helped make early crewed spaceflight possible at NASA, including the orbital flight of John Glenn. Her work helped open doors for women and Black mathematicians in science."
  },
  {
    "name": "Ada Lovelace",
    "category": "Science",
    "origin": "United Kingdom",
    "years": "1815–1852",
    "role": "Mathematician",
    "bio": "Often described as the first computer programmer, she wrote notes on Charles Babbage’s proposed Analytical Engine that included an algorithm intended for a machine."
  },
  {
    "name": "Rosalind Franklin",
    "category": "Science",
    "origin": "United Kingdom",
    "years": "1920–1958",
    "role": "Chemist and crystallographer",
    "bio": "Her X-ray diffraction research produced crucial evidence about the structure of DNA and advanced understanding of viruses and molecular structures."
  },
  {
    "name": "Chien-Shiung Wu",
    "category": "Science",
    "origin": "China / United States",
    "years": "1912–1997",
    "role": "Experimental physicist",
    "bio": "Known for the Wu experiment, which demonstrated that parity is not conserved in weak nuclear interactions and reshaped fundamental physics."
  },
  {
    "name": "Tu Youyou",
    "category": "Science",
    "origin": "China",
    "years": "1930–",
    "role": "Pharmaceutical chemist",
    "bio": "Her discovery of artemisinin, a treatment for malaria, has saved millions of lives. She received the 2015 Nobel Prize in Physiology or Medicine."
  },
  {
    "name": "Wangari Maathai",
    "category": "Activism",
    "origin": "Kenya",
    "years": "1940–2011",
    "role": "Environmental and democracy activist",
    "bio": "Founded the Green Belt Movement, which supported community tree planting and women's leadership. She was the first African woman to receive the Nobel Peace Prize."
  },
  {
    "name": "Jane Goodall",
    "category": "Science",
    "origin": "United Kingdom",
    "years": "1934–",
    "role": "Primatologist and conservationist",
    "bio": "Her long-term study of wild chimpanzees transformed primatology and inspired generations of conservationists through the Jane Goodall Institute."
  },
  {
    "name": "Mae Jemison",
    "category": "Science",
    "origin": "United States",
    "years": "1956–",
    "role": "Physician and astronaut",
    "bio": "Became the first Black woman to travel into space in 1992. She later founded initiatives connecting science, technology, and society."
  },
  {
    "name": "Sally Ride",
    "category": "Science",
    "origin": "United States",
    "years": "1951–2012",
    "role": "Astronaut and physicist",
    "bio": "Became the first American woman in space in 1983 and later worked to encourage young people, especially girls, to study science."
  },
  {
    "name": "Hedy Lamarr",
    "category": "Science",
    "origin": "Austria / United States",
    "years": "1914–2000",
    "role": "Actor and inventor",
    "bio": "Alongside her film career, she co-developed a frequency-hopping communication concept with George Antheil that later informed wireless technology."
  },
  {
    "name": "Mary Anning",
    "category": "Science",
    "origin": "United Kingdom",
    "years": "1799–1847",
    "role": "Fossil collector and paleontologist",
    "bio": "Her discoveries of important Jurassic marine fossils helped shape early paleontology, despite barriers facing women in science."
  },
  {
    "name": "Barbara McClintock",
    "category": "Science",
    "origin": "United States",
    "years": "1902–1992",
    "role": "Geneticist",
    "bio": "Discovered transposable elements, sometimes called jumping genes. Her work transformed genetics and earned her the 1983 Nobel Prize."
  },
  {
    "name": "Emmanuelle Charpentier",
    "category": "Science",
    "origin": "France",
    "years": "1968–",
    "role": "Microbiologist",
    "bio": "Co-developed CRISPR-Cas9 gene-editing technology with Jennifer Doudna, opening new possibilities for biological research."
  },
  {
    "name": "Jennifer Doudna",
    "category": "Science",
    "origin": "United States",
    "years": "1964–",
    "role": "Biochemist",
    "bio": "Co-developed CRISPR-Cas9 as a programmable gene-editing tool and received the 2020 Nobel Prize in Chemistry."
  },
  {
    "name": "Lise Meitner",
    "category": "Science",
    "origin": "Austria / Sweden",
    "years": "1878–1968",
    "role": "Physicist",
    "bio": "Helped explain nuclear fission theoretically, making a lasting contribution to nuclear physics despite being overlooked for the Nobel Prize awarded for the discovery."
  },
  {
    "name": "Hypatia",
    "category": "Science",
    "origin": "Alexandria, Roman Egypt",
    "years": "c. 350–415",
    "role": "Mathematician and philosopher",
    "bio": "A respected teacher and scholar in Alexandria, remembered for her work in mathematics and philosophy and as a symbol of intellectual inquiry."
  },
  {
    "name": "Sofia Kovalevskaya",
    "category": "Science",
    "origin": "Russia / Sweden",
    "years": "1850–1891",
    "role": "Mathematician",
    "bio": "A groundbreaking mathematician who made major contributions to analysis and mechanics and became one of the first women to hold a modern European university professorship in mathematics."
  },
  {
    "name": "Rachel Carson",
    "category": "Activism",
    "origin": "United States",
    "years": "1907–1964",
    "role": "Marine biologist and author",
    "bio": "Her book Silent Spring raised public awareness about the environmental effects of pesticides and helped inspire the modern environmental movement."
  },
  {
    "name": "Maryam Mirzakhani",
    "category": "Science",
    "origin": "Iran",
    "years": "1977–2017",
    "role": "Mathematician",
    "bio": "The first woman to receive the Fields Medal, she made influential contributions to geometry and the dynamics of mathematical surfaces."
  },
  {
    "name": "Eleanor Roosevelt",
    "category": "Leadership",
    "origin": "United States",
    "years": "1884–1962",
    "role": "Diplomat and human rights advocate",
    "bio": "As chair of the UN Commission on Human Rights, she helped guide the drafting and adoption of the Universal Declaration of Human Rights."
  },
  {
    "name": "Rosa Parks",
    "category": "Activism",
    "origin": "United States",
    "years": "1913–2005",
    "role": "Civil rights activist",
    "bio": "Her refusal to give up her bus seat in Montgomery, Alabama, became a catalyst for the Montgomery Bus Boycott and the wider US civil rights movement."
  },
  {
    "name": "Malala Yousafzai",
    "category": "Activism",
    "origin": "Pakistan",
    "years": "1997–",
    "role": "Education activist",
    "bio": "Advocates for every girl's right to education after surviving an attack for speaking out. She became the youngest Nobel Peace Prize laureate."
  },
  {
    "name": "Harriet Tubman",
    "category": "Activism",
    "origin": "United States",
    "years": "c. 1822–1913",
    "role": "Abolitionist and humanitarian",
    "bio": "Escaped slavery and repeatedly risked her life to guide enslaved people to freedom through the Underground Railroad. She also served the Union during the Civil War."
  },
  {
    "name": "Emmeline Pankhurst",
    "category": "Activism",
    "origin": "United Kingdom",
    "years": "1858–1928",
    "role": "Suffragette leader",
    "bio": "Led militant campaigning for women's voting rights in Britain and became one of the best-known figures in the suffrage movement."
  },
  {
    "name": "Simone de Beauvoir",
    "category": "Literature",
    "origin": "France",
    "years": "1908–1986",
    "role": "Writer and philosopher",
    "bio": "Her book The Second Sex became a foundational text in modern feminist thought and examined how societies construct women's roles."
  },
  {
    "name": "Huda Sha'arawi",
    "category": "Activism",
    "origin": "Egypt",
    "years": "1879–1947",
    "role": "Feminist and nationalist leader",
    "bio": "A leading Egyptian feminist who founded the Egyptian Feminist Union and campaigned for women's education and public participation."
  },
  {
    "name": "Benazir Bhutto",
    "category": "Leadership",
    "origin": "Pakistan",
    "years": "1953–2007",
    "role": "Prime minister",
    "bio": "Pakistan's first woman prime minister and the first woman to lead a democratic government in a Muslim-majority country in modern times."
  },
  {
    "name": "Indira Gandhi",
    "category": "Leadership",
    "origin": "India",
    "years": "1917–1984",
    "role": "Prime minister",
    "bio": "India's first and, to date, only woman prime minister, serving across two periods and shaping the country's domestic and international politics."
  },
  {
    "name": "Ellen Johnson Sirleaf",
    "category": "Leadership",
    "origin": "Liberia",
    "years": "1938–",
    "role": "President and economist",
    "bio": "Africa's first elected female head of state, she helped lead Liberia's post-war recovery and shared the 2011 Nobel Peace Prize."
  },
  {
    "name": "Jacinda Ardern",
    "category": "Leadership",
    "origin": "New Zealand",
    "years": "1980–",
    "role": "Former prime minister",
    "bio": "As prime minister, she became known internationally for her communication and crisis leadership, and for bringing a young family into the public role."
  },
  {
    "name": "Angela Merkel",
    "category": "Leadership",
    "origin": "Germany",
    "years": "1954–",
    "role": "Former chancellor",
    "bio": "Germany's first woman chancellor, she served for 16 years and became one of Europe's most influential political leaders."
  },
  {
    "name": "Sirimavo Bandaranaike",
    "category": "Leadership",
    "origin": "Sri Lanka",
    "years": "1916–2000",
    "role": "Prime minister",
    "bio": "Became the world's first woman prime minister in 1960 and served as a major political figure in Sri Lanka for decades."
  },
  {
    "name": "Golda Meir",
    "category": "Leadership",
    "origin": "Israel",
    "years": "1898–1978",
    "role": "Prime minister",
    "bio": "One of the first women to lead a modern state, she served as Israel's prime minister from 1969 to 1974."
  },
  {
    "name": "Queen Nzinga",
    "category": "Leadership",
    "origin": "Ndongo and Matamba",
    "years": "c. 1583–1663",
    "role": "Monarch and diplomat",
    "bio": "Resisted Portuguese expansion in present-day Angola through diplomacy, statecraft, and military leadership."
  },
  {
    "name": "Aung San Suu Kyi",
    "category": "Leadership",
    "origin": "Myanmar",
    "years": "1945–",
    "role": "Political figure",
    "bio": "Became a prominent symbol of Myanmar's pro-democracy movement and received the Nobel Peace Prize in 1991; her later record and role have also drawn extensive criticism."
  },
  {
    "name": "Shirin Ebadi",
    "category": "Activism",
    "origin": "Iran",
    "years": "1947–",
    "role": "Lawyer and human rights activist",
    "bio": "An Iranian lawyer who defended women's and children's rights and became the first Iranian and first Muslim woman to receive the Nobel Peace Prize."
  },
  {
    "name": "Leymah Gbowee",
    "category": "Activism",
    "origin": "Liberia",
    "years": "1972–",
    "role": "Peace activist",
    "bio": "Organized a women's peace movement that helped bring an end to Liberia's civil war; she shared the 2011 Nobel Peace Prize."
  },
  {
    "name": "Rigoberta Menchú",
    "category": "Activism",
    "origin": "Guatemala",
    "years": "1959–",
    "role": "Indigenous rights activist",
    "bio": "A K'iche' Maya activist who brought international attention to Indigenous rights and the violence experienced by Guatemala's Indigenous communities."
  },
  {
    "name": "Dolores Huerta",
    "category": "Activism",
    "origin": "United States",
    "years": "1930–",
    "role": "Labor leader",
    "bio": "Co-founded the United Farm Workers and has spent decades organizing for farmworkers' rights and social justice."
  },
  {
    "name": "Tarana Burke",
    "category": "Activism",
    "origin": "United States",
    "years": "1973–",
    "role": "Activist",
    "bio": "Founded the Me Too movement to support survivors of sexual violence and build a culture of accountability and solidarity."
  },
  {
    "name": "Greta Thunberg",
    "category": "Activism",
    "origin": "Sweden",
    "years": "2003–",
    "role": "Climate activist",
    "bio": "Helped spark a global youth climate movement after beginning a school strike for climate action in 2018."
  },
  {
    "name": "Audre Lorde",
    "category": "Literature",
    "origin": "United States",
    "years": "1934–1992",
    "role": "Poet and essayist",
    "bio": "Her writing explored race, gender, sexuality, and identity, and influenced feminist, civil rights, and LGBTQ+ movements."
  },
  {
    "name": "Maya Angelou",
    "category": "Literature",
    "origin": "United States",
    "years": "1928–2014",
    "role": "Poet and memoirist",
    "bio": "Her acclaimed memoir I Know Why the Caged Bird Sings and her poetry explored identity, resilience, and the Black American experience."
  },
  {
    "name": "Toni Morrison",
    "category": "Literature",
    "origin": "United States",
    "years": "1931–2019",
    "role": "Novelist and editor",
    "bio": "Her novels, including Beloved, explored memory, history, and Black life in America. She received the Nobel Prize in Literature in 1993."
  },
  {
    "name": "Chimamanda Ngozi Adichie",
    "category": "Literature",
    "origin": "Nigeria",
    "years": "1977–",
    "role": "Writer",
    "bio": "Her novels and essays, including We Should All Be Feminists, have shaped contemporary conversations about identity, gender, and culture."
  },
  {
    "name": "Virginia Woolf",
    "category": "Literature",
    "origin": "United Kingdom",
    "years": "1882–1941",
    "role": "Writer",
    "bio": "A central modernist author whose novels and essays, including A Room of One's Own, explored consciousness, creativity, and women's independence."
  },
  {
    "name": "Mary Shelley",
    "category": "Literature",
    "origin": "United Kingdom",
    "years": "1797–1851",
    "role": "Novelist",
    "bio": "Wrote Frankenstein, a landmark work often regarded as one of the earliest science-fiction novels, when she was still a teenager."
  },
  {
    "name": "Murasaki Shikibu",
    "category": "Literature",
    "origin": "Japan",
    "years": "c. 973–c. 1014",
    "role": "Writer",
    "bio": "Author of The Tale of Genji, a classic of Japanese literature often described as the world's first novel."
  },
  {
    "name": "Isabel Allende",
    "category": "Literature",
    "origin": "Chile",
    "years": "1942–",
    "role": "Novelist",
    "bio": "Her internationally read novels blend family histories, political change, and magical realism, beginning with The House of the Spirits."
  },
  {
    "name": "Gabriela Mistral",
    "category": "Literature",
    "origin": "Chile",
    "years": "1889–1957",
    "role": "Poet and educator",
    "bio": "The first Latin American author to receive the Nobel Prize in Literature, recognized for poetry shaped by emotion and human concerns."
  },
  {
    "name": "Rupi Kaur",
    "category": "Literature",
    "origin": "India / Canada",
    "years": "1992–",
    "role": "Poet and artist",
    "bio": "Her illustrated poetry collections reached a broad global audience and helped popularize contemporary minimalist poetry."
  },
  {
    "name": "Frida Kahlo",
    "category": "Arts",
    "origin": "Mexico",
    "years": "1907–1954",
    "role": "Painter",
    "bio": "Known for vivid self-portraits exploring identity, pain, and Mexican culture, she became one of the most recognized artists of the twentieth century."
  },
  {
    "name": "Artemisia Gentileschi",
    "category": "Arts",
    "origin": "Italy",
    "years": "1593–c. 1656",
    "role": "Baroque painter",
    "bio": "A major Baroque painter whose dramatic works often centered women from history and mythology; she built a successful career in a male-dominated art world."
  },
  {
    "name": "Georgia O'Keeffe",
    "category": "Arts",
    "origin": "United States",
    "years": "1887–1986",
    "role": "Modernist painter",
    "bio": "Known for bold paintings of flowers, landscapes, and New Mexico subjects, she became a defining figure in American modernism."
  },
  {
    "name": "Yayoi Kusama",
    "category": "Arts",
    "origin": "Japan",
    "years": "1929–",
    "role": "Artist",
    "bio": "Known for immersive installations, mirrored rooms, and polka-dot motifs, she has influenced contemporary art across generations."
  },
  {
    "name": "Zaha Hadid",
    "category": "Arts",
    "origin": "Iraq / United Kingdom",
    "years": "1950–2016",
    "role": "Architect",
    "bio": "The first woman to receive the Pritzker Architecture Prize, she became known for bold, fluid architectural forms."
  },
  {
    "name": "Maya Lin",
    "category": "Arts",
    "origin": "United States",
    "years": "1959–",
    "role": "Architect and artist",
    "bio": "Designed the Vietnam Veterans Memorial in Washington, D.C., while still a student, and has continued to create influential public art and architecture."
  },
  {
    "name": "Miriam Makeba",
    "category": "Arts",
    "origin": "South Africa",
    "years": "1932–2008",
    "role": "Singer and activist",
    "bio": "Known as Mama Africa, she brought African music to international audiences and used her platform to oppose apartheid."
  },
  {
    "name": "Nina Simone",
    "category": "Arts",
    "origin": "United States",
    "years": "1933–2003",
    "role": "Singer and pianist",
    "bio": "A singular musician whose work blended jazz, blues, classical, and soul with powerful songs connected to the civil rights movement."
  },
  {
    "name": "Aretha Franklin",
    "category": "Arts",
    "origin": "United States",
    "years": "1942–2018",
    "role": "Singer",
    "bio": "Known as the Queen of Soul, she became one of the most influential voices in popular music and an enduring symbol of musical excellence."
  },
  {
    "name": "Beyoncé",
    "category": "Arts",
    "origin": "United States",
    "years": "1981–",
    "role": "Singer and performer",
    "bio": "A globally influential artist whose music, performances, and visual projects have shaped contemporary pop and R&B and celebrated Black culture."
  },
  {
    "name": "Rihanna",
    "category": "Arts",
    "origin": "Barbados",
    "years": "1988–",
    "role": "Singer and entrepreneur",
    "bio": "A chart-topping artist who expanded into beauty and fashion entrepreneurship, including the Fenty brands."
  },
  {
    "name": "Maya Plisetskaya",
    "category": "Arts",
    "origin": "Russia",
    "years": "1925–2015",
    "role": "Ballet dancer",
    "bio": "One of the twentieth century's great ballerinas, celebrated for her expressive performances and long career with the Bolshoi Ballet."
  },
  {
    "name": "Misty Copeland",
    "category": "Arts",
    "origin": "United States",
    "years": "1982–",
    "role": "Ballet dancer",
    "bio": "Became the first Black woman promoted to principal dancer at American Ballet Theatre, inspiring wider representation in ballet."
  },
  {
    "name": "Serena Williams",
    "category": "Sports",
    "origin": "United States",
    "years": "1981–",
    "role": "Tennis champion",
    "bio": "One of tennis's most accomplished champions, she won 23 Grand Slam singles titles in the Open Era and influenced sport far beyond the court."
  },
  {
    "name": "Billie Jean King",
    "category": "Sports",
    "origin": "United States",
    "years": "1943–",
    "role": "Tennis champion and advocate",
    "bio": "A champion tennis player who fought for gender equality in sport and founded the Women's Tennis Association's predecessor era of organizing."
  },
  {
    "name": "Simone Biles",
    "category": "Sports",
    "origin": "United States",
    "years": "1997–",
    "role": "Gymnast",
    "bio": "Widely regarded as one of the greatest gymnasts ever, she is known for extraordinary difficulty, precision, and advocacy for athlete well-being."
  },
  {
    "name": "Wilma Rudolph",
    "category": "Sports",
    "origin": "United States",
    "years": "1940–1994",
    "role": "Sprinter",
    "bio": "Overcame childhood illness to become an Olympic champion and the first American woman to win three gold medals in a single Olympic Games."
  },
  {
    "name": "Nadia Comăneci",
    "category": "Sports",
    "origin": "Romania",
    "years": "1961–",
    "role": "Gymnast",
    "bio": "Made Olympic history at the 1976 Montreal Games by earning the first perfect 10 in Olympic gymnastics."
  },
  {
    "name": "Althea Gibson",
    "category": "Sports",
    "origin": "United States",
    "years": "1927–2003",
    "role": "Tennis and golf pioneer",
    "bio": "The first Black player to win a Grand Slam tennis title, she broke racial barriers in tennis and later competed professionally in golf."
  },
  {
    "name": "Megan Rapinoe",
    "category": "Sports",
    "origin": "United States",
    "years": "1985–",
    "role": "Footballer and advocate",
    "bio": "A World Cup-winning footballer known for her play and public advocacy for equal pay and LGBTQ+ rights."
  },
  {
    "name": "Naomi Osaka",
    "category": "Sports",
    "origin": "Japan / Haiti",
    "years": "1997–",
    "role": "Tennis champion",
    "bio": "A multiple Grand Slam champion who has spoken publicly about mental health and used her platform to support social causes."
  },
  {
    "name": "Ruth Bader Ginsburg",
    "category": "Leadership",
    "origin": "United States",
    "years": "1933–2020",
    "role": "Supreme Court justice",
    "bio": "A US Supreme Court justice whose legal work and opinions helped advance gender equality and shaped constitutional law."
  },
  {
    "name": "Sonia Sotomayor",
    "category": "Leadership",
    "origin": "United States",
    "years": "1954–",
    "role": "Supreme Court justice",
    "bio": "The first Latina justice on the US Supreme Court, she has written influential opinions and spoken about opportunity and public service."
  },
  {
    "name": "Amelia Earhart",
    "category": "Science",
    "origin": "United States",
    "years": "1897–1937",
    "role": "Aviation pioneer",
    "bio": "Set multiple aviation records and became the first woman to fly solo across the Atlantic Ocean, inspiring generations of pilots."
  },
  {
    "name": "Bessie Coleman",
    "category": "Science",
    "origin": "United States",
    "years": "1892–1926",
    "role": "Aviation pioneer",
    "bio": "The first African American woman and first Native American woman to hold a pilot license, she challenged racial and gender barriers in aviation."
  },
  {
    "name": "Valentina Tereshkova",
    "category": "Science",
    "origin": "Russia",
    "years": "1937–",
    "role": "Cosmonaut",
    "bio": "Became the first woman in space in 1963, completing a solo mission aboard Vostok 6."
  },
  {
    "name": "Suni Williams",
    "category": "Science",
    "origin": "United States",
    "years": "1965–",
    "role": "Astronaut",
    "bio": "A NASA astronaut known for long-duration missions aboard the International Space Station and contributions to human spaceflight."
  },
  {
    "name": "Sister Rosetta Tharpe",
    "category": "Arts",
    "origin": "United States",
    "years": "1915–1973",
    "role": "Singer and guitarist",
    "bio": "A gospel musician whose electric guitar playing and performance style helped shape the sound of early rock and roll."
  },
  {
    "name": "Ella Fitzgerald",
    "category": "Arts",
    "origin": "United States",
    "years": "1917–1996",
    "role": "Jazz singer",
    "bio": "Known as the First Lady of Song, she became one of the most celebrated jazz vocalists, admired for her range and improvisation."
  },
  {
    "name": "Josephine Baker",
    "category": "Arts",
    "origin": "United States / France",
    "years": "1906–1975",
    "role": "Performer and resistance agent",
    "bio": "An international entertainer who also supported the French Resistance during World War II and later campaigned against racism."
  },
  {
    "name": "Lata Mangeshkar",
    "category": "Arts",
    "origin": "India",
    "years": "1929–2022",
    "role": "Playback singer",
    "bio": "One of India's most influential singers, whose voice featured in thousands of songs across several decades of Indian cinema."
  },
  {
    "name": "Asha Bhosle",
    "category": "Arts",
    "origin": "India",
    "years": "1933–",
    "role": "Playback singer",
    "bio": "A prolific Indian singer whose versatile voice spans film music, pop, classical, and many other genres."
  },
  {
    "name": "Amrita Sher-Gil",
    "category": "Arts",
    "origin": "Hungary / India",
    "years": "1913–1941",
    "role": "Painter",
    "bio": "A pioneering modern Indian artist whose paintings brought together European techniques and subjects from Indian life."
  },
  {
    "name": "Sarojini Naidu",
    "category": "Literature",
    "origin": "India",
    "years": "1879–1949",
    "role": "Poet and independence activist",
    "bio": "Known as the Nightingale of India, she combined poetry with leadership in the Indian independence movement and became a prominent political figure."
  },
  {
    "name": "Savitribai Phule",
    "category": "Activism",
    "origin": "India",
    "years": "1831–1897",
    "role": "Educator and social reformer",
    "bio": "A pioneer of girls' education in India who opened schools for girls with Jyotirao Phule and challenged caste and gender discrimination."
  },
  {
    "name": "Fatima al-Fihri",
    "category": "Leadership",
    "origin": "Tunisia / Morocco",
    "years": "c. 800s",
    "role": "Founder and patron",
    "bio": "Tradition credits her with founding the al-Qarawiyyin mosque and learning center in Fez, which developed into a historic center of scholarship."
  },
  {
    "name": "Tawakkol Karman",
    "category": "Activism",
    "origin": "Yemen",
    "years": "1979–",
    "role": "Journalist and activist",
    "bio": "A leading voice in Yemen's pro-democracy movement, she shared the 2011 Nobel Peace Prize for nonviolent struggle for women's safety and rights."
  },
  {
    "name": "Nawal El Saadawi",
    "category": "Literature",
    "origin": "Egypt",
    "years": "1931–2021",
    "role": "Writer and physician",
    "bio": "Her books and activism challenged gender inequality and social restrictions, making her a prominent feminist voice in the Arab world."
  },
  {
    "name": "Queen Elizabeth II",
    "category": "Leadership",
    "origin": "United Kingdom",
    "years": "1926–2022",
    "role": "Monarch",
    "bio": "The longest-reigning British monarch, she served as a public figure through major social and political changes over seven decades."
  },
  {
    "name": "Catherine the Great",
    "category": "Leadership",
    "origin": "Russia",
    "years": "1729–1796",
    "role": "Empress",
    "bio": "Ruled the Russian Empire for more than three decades, expanded its territory, and supported aspects of education and the arts."
  },
  {
    "name": "Joan of Arc",
    "category": "Leadership",
    "origin": "France",
    "years": "c. 1412–1431",
    "role": "Military figure and saint",
    "bio": "A teenage French figure who inspired troops during the Hundred Years' War and became a lasting symbol in French history."
  },
  {
    "name": "Florence Nightingale",
    "category": "Activism",
    "origin": "Italy / United Kingdom",
    "years": "1820–1910",
    "role": "Nurse and statistician",
    "bio": "Reformed nursing and hospital sanitation, using data and practical changes to improve patient care and professional standards."
  },
  {
    "name": "Clara Barton",
    "category": "Activism",
    "origin": "United States",
    "years": "1821–1912",
    "role": "Nurse and humanitarian",
    "bio": "Founded the American Red Cross and organized relief for wounded soldiers and people affected by disasters."
  },
  {
    "name": "Helen Keller",
    "category": "Activism",
    "origin": "United States",
    "years": "1880–1968",
    "role": "Author and disability rights advocate",
    "bio": "A deafblind writer and speaker who campaigned for disability rights, education, and social reform around the world."
  },
  {
    "name": "Temple Grandin",
    "category": "Science",
    "origin": "United States",
    "years": "1947–",
    "role": "Scientist and advocate",
    "bio": "An animal behavior scientist whose work influenced livestock handling practices and who has advocated for autistic people."
  },
  {
    "name": "Esther Duflo",
    "category": "Science",
    "origin": "France / United States",
    "years": "1972–",
    "role": "Economist",
    "bio": "A development economist whose field experiments transformed research on poverty reduction. She shared the 2019 Nobel Prize in Economic Sciences."
  },
  {
    "name": "Kiran Mazumdar-Shaw",
    "category": "Leadership",
    "origin": "India",
    "years": "1953–",
    "role": "Biotech entrepreneur",
    "bio": "Founded Biocon and became a leading figure in biotechnology, helping expand access to affordable biopharmaceuticals."
  },
  {
    "name": "Sister Nivedita",
    "category": "Activism",
    "origin": "Ireland / India",
    "years": "1867–1911",
    "role": "Educator and social worker",
    "bio": "An educator and disciple of Swami Vivekananda who supported girls' education and social reform in India."
  },
  {
    "name": "Anna Politkovskaya",
    "category": "Activism",
    "origin": "Russia",
    "years": "1958–2006",
    "role": "Journalist",
    "bio": "Reported on human rights abuses and the conflict in Chechnya, becoming known for her independent and courageous journalism."
  },
  {
    "name": "Dame Whina Cooper",
    "category": "Activism",
    "origin": "New Zealand",
    "years": "1895–1994",
    "role": "Māori leader",
    "bio": "A prominent Māori leader who campaigned for Indigenous rights and led the 1975 Māori land march."
  },
  {
    "name": "Hannah Arendt",
    "category": "Literature",
    "origin": "Germany / United States",
    "years": "1906–1975",
    "role": "Political theorist",
    "bio": "Her influential writing examined totalitarianism, power, and political responsibility, shaping modern political thought."
  },
  {
    "name": "Bibi Khadija",
    "category": "Leadership",
    "origin": "Arabia",
    "years": "c. 555–619",
    "role": "Merchant and community figure",
    "bio": "A respected merchant in Mecca, remembered in Islamic tradition for her business leadership and support for the early Muslim community."
  },
  {
    "name": "Miriam Rothschild",
    "category": "Science",
    "origin": "United Kingdom",
    "years": "1908–2005",
    "role": "Naturalist and zoologist",
    "bio": "A pioneering naturalist whose research on fleas, butterflies, and chemical ecology advanced understanding of animal relationships."
  },
  {
    "name": "Saina Nehwal",
    "category": "Sports",
    "origin": "India",
    "years": "1990–",
    "role": "Badminton player",
    "bio": "A leading Indian badminton champion who helped raise the sport's profile nationally and won an Olympic bronze medal."
  },
  {
    "name": "P. V. Sindhu",
    "category": "Sports",
    "origin": "India",
    "years": "1995–",
    "role": "Badminton player",
    "bio": "An Olympic medalist and world champion who became one of India's most successful badminton players."
  },
  {
    "name": "Dipa Karmakar",
    "category": "Sports",
    "origin": "India",
    "years": "1993–",
    "role": "Gymnast",
    "bio": "Made history as the first Indian woman gymnast to compete at the Olympics and helped bring wider attention to gymnastics in India."
  }
];
