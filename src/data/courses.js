import { MathJax } from "better-react-mathjax"
/* ==========================================================================
   KMI/ALGO - ALGORITMIZACE
   ========================================================================== */

/* --- Algoritmy - zdroje --------------------------------------------------- */

const algoSources = [
    {name: "První slidy Prof. Bělohlávka", url: "https://soubor.inf.upol.cz/index.php/s/44LSDq3kPJZEx4s?dir=/&amp;editing=false&amp;openfile=true"},
    {name: "Druhé slidy Prof. Bělohlávka", url: "https://soubor.inf.upol.cz/index.php/s/PZ9LamA9yBT329b?dir=/&amp;editing=false&amp;openfile=true"},
    {name: "Cormen Introduction to algorithms", url: "https://github.com/calvint/AlgorithmsOneProblems/blob/master/Algorithms/Thomas%20H.%20Cormen,%20Charles%20E.%20Leiserson,%20Ronald%20L.%20Rivest,%20Clifford%20Stein%20Introduction%20to%20Algorithms,%20Third%20Edition%20%202009.pdf"},
    {name: "Cvičebnice od kolegy Baloga", url: "https://luckyluke66.github.io/materialy/ALGO.pdf"}
]



const algoScoresUrl = "https://docs.google.com/spreadsheets/d/15I2LRXHdkGZ2-MYaxuf4sSiF7PWd4tKg4rM5ZEr2Hsw/edit?usp=sharing"

/* --- Algoritmy - hodiny ---------------------------------------------------- */
const algoLecture1 = {
    id: "1",
    topic: "Úvodní hodina, opakování elementárních funkcí",
    date: "22. 9. 2026",
    content: [
        <>V úvodní hodině jsme si prošli <span>podmínky zápočtu</span> a plánovanou <span>strukturu a obsah kurzu</span>. Jelikož hodina proběhla před první přednáškou, zopakovali jsme si <span>elementární funkce</span>.</>,
        <>Zopakovali jsme si <span>základní terminologii spojenou s funkcemi</span> – funkční předpis a funkční hodnotu v bodě. Následně jsme se věnovali <span>základním vlastnostem funkcí</span>, konkrétně definičnímu oboru, oboru hodnot, monotonii, omezenosti a extrémům. Poté jsme postupně prošli <span>elementární funkce</span>, konkrétně lineární, kvadratickou, exponenciální, logaritmickou a goniometrické funkce a faktoriál. U jednotlivých funkcí jsme si zároveň určovali <span>jejich základní vlastnosti</span>.</>,
        <>Studenti by měli být schopni <span>zakreslit do grafu libovolnou z uvedených elementárních funkcí a určit její základní vlastnosti</span>.</>
    ],
    tasks: [ 
        <> Do jednoho souřadnicového systému zakreslete grafy následujících funkcí: 
        <MathJax> 
            {"\\begin{aligned} f(x)&=2x-3 \\\\ g(x)&=-\\frac{x}{2}+4 \\\\ h(x)&=(x-2)^2-3 \\\\ k(x)&=2^{x-1}+1 \\\\ l(x)&=\\log_2(x+2) \\end{aligned}"} 
        </MathJax> 
        U každé funkce určete podle typu funkce relevantní vlastnosti. <span> Zároveň se zaměřte na to, jak jednotlivé parametry ovlivňují tvar a polohu grafu. </span> 
        </> 
    ]
}

const algoLecture2 = {
    id: "2",
    topic: "Problém a algoritmus",
    date: "29. 9. 2026",
    content: [
        <>V úvodu hodiny studenti vyplnili <span>krátký opakovací kvíz zaměřený na elementární funkce</span>.</>,
        <>Následně jsme si zopakovali <span>základní pojmy z přednášky</span>, konkrétně problém, instanci problému, rozhodovací problém, algoritmus a instrukci. Zaměřili jsme se především na <span>rozdíl mezi problémem a jeho instancí</span> a na určení <span>vstupní (IN) a výstupní (OUT) množiny problému</span>. Na konkrétních příkladech jsme si ukázali, jak lze problém formálně popsat a vytvořit jeho konkrétní instanci. Dále jsme se věnovali <span>vztahu mezi problémem a algoritmem</span> a algoritmus jsme chápali jako posloupnost jednoznačně definovaných instrukcí vedoucích k řešení problému.</>,
        <>Studenti by měli být schopni <span>rozlišit problém a instanci problému, určit vstupní a výstupní množinu konkrétního problému a vytvořit jeho instanci</span>. Zároveň by měli <span>rozumět vztahu mezi problémem a algoritmem a být schopni navrhnout jednoduchý algoritmus jako posloupnost instrukcí</span>.</>
    ],
    tasks: [
        <>Uvažujte problém <span>rozhodnutí, zda je zadané přirozené číslo prvočíslo</span>. Určete <span>vstupní (IN) a výstupní (OUT) množinu problému</span> a vytvořte alespoň dvě konkrétní instance (jednu, pro kterou je odpověď ano, a jednu, pro kterou je odpověď ne). Následně navrhněte <span>algoritmus jako posloupnost jednotlivých instrukcí</span>, který tento problém řeší. <span>Určete také, zda se jedná o rozhodovací problém, a své tvrzení zdůvodněte.</span></>
    ],

}

const algoLecture3 = {
    id: "3",
    topic: "Pseudokód a Euklidův algoritmus",
    date: "6. 10. 2026",
    content: [
        <>Navázali jsme na pojmy z předchozí hodiny a zaměřili se na <span>způsoby zápisu algoritmu</span>. Ukázali jsme si tři základní možnosti - popis pomocí přirozeného jazyka, zápis v konkrétním programovacím jazyce a zápis pomocí pseudokódu. Následně jsme se seznámili se <span>základními konstrukcemi pseudokódu</span>, které budeme v průběhu kurzu používat, například přiřazením, podmínkami, cykly, voláním funkcí, návratovou hodnotou a prací s poli.</>,
        <>Dále jsme si představili <span>základní vlastnosti algoritmů</span>, kterými se budeme v následujících hodinách podrobněji zabývat (korektnost, složitost a optimalitu). U jednotlivých pojmů jsme si na jednoduchých příkladech vysvětlili jejich základní význam a motivaci. V závěru hodiny jsme se věnovali <span>hledání největšího společného dělitele</span> a na konkrétních vstupech jsme simulovali průběh <span>naivního a Eukleidova algoritmu</span>.</>,
        <>Studenti by měli být schopni <span>přečíst jednoduchý pseudokód, sledovat jeho průběh a popsat, co daný algoritmus provádí</span>. V dalších hodinách se budeme postupně zaměřovat také na <span>samostatný návrh posloupnosti instrukcí a jejich zápis pomocí pseudokódu</span>.</>
    ],
    tasks: [
        <>Navrhněte v pseudokódu algoritmus, kde IN: číslo x, OUT: jeho ciferný součet.</>,
        <>Navrhněte v pseudokódu algoritmus, kde IN: číslo x, OUT: součet jeho dělitelů.</>
    ],

}

const algoLecture4 = {
    id: "4",
    topic: "Časová složitost a rekurze",
    date: "13. 10. 2026",
    content: [
        <>Na předchozí hodinu jsme navázali <span>rekurzivní verzí Eukleidova algoritmu</span>. Nejprve jsme si rekurzi vysvětlili intuitivně a následně jsme se zaměřili na <span>rekurzivní krok a ukončovací podmínku</span>. Princip rekurze jsme dále procvičili na algoritmech pro <span>výpočet faktoriálu a Fibonacciho posloupnosti</span>.</>,
        <>Ve druhé části hodiny jsme se věnovali <span>časové složitosti algoritmů</span>. Nejprve jsme si intuitivně vysvětlili, co znamená závislost množství vykonané práce na velikosti vstupu, a následně jsme přešli k <span>formální definici časové složitosti v nejhorším a průměrném případě</span>. Na jednoduchých algoritmech jsme určovali velikost vstupu, počet provedených elementárních kroků a z nich odvozovali časovou složitost. V závěru jsme si na motivačním příkladu porovnali <span>rychlost růstu různých funkcí</span>, na což navážeme v dalších hodinách při zavedení asymptotických mezí.</>,
        <>Studenti by si měli z hodiny odnést <span>základní představu o fungování rekurzivního algoritmu</span> a měli by být schopni navrhnout jednoduchý rekurzivní algoritmus včetně jeho ukončovací podmínky. Zároveň by měli být schopni <span>správně definovat časovou složitost algoritmu</span>, rozlišit časovou složitost v nejhorším a průměrném případě a u jednoduchého algoritmu přibližně určit její průběh. Důraz je především na správné pochopení a formulaci pojmu časová složitost.</>
    ],
    tasks: [
        <>Navrhněte dvě varianty algoritmu pro <span>výpočet n-tého členu Fibonacciho posloupnosti</span> – jednu rekurzivní a jednu nerekurzivní. Obě varianty zapište pomocí pseudokódu. Následně porovnejte <span>časovou složitost obou algoritmů</span> a vysvětlete, proč se jejich časová složitost liší.</>
    ]
}

const algoLecture5 = {
    id: "5",
    topic: "Insertion sort",
    date: "20. 10. 2026",
    content: [
        <>Jediným tématem hodiny byl první třídicí (řadicí) algoritmus <span>Insertion sort</span>. V úvodu jsme si zopakovali <span>problém třídění a jeho vstupní a výstupní množinu</span>.</>,
        <>Následně jsme si ukázali, že existuje <span>více algoritmů třídění</span> a že některé z nich jsou velmi intuitivní. Poté jsme společně postupně odvodili <span>korektní pseudokód Insertion sortu</span> a provedli jeho simulaci na několika vstupech.</>,
        <>Studenti by měli být schopni popsat princip Insertion sortu, zapsat jeho pseudokód a sledovat jeho průběh na konkrétním vstupu.</>
    ],
    tasks: [
        <>Naprogramujte <span>Insertion sort</span> v libovolném programovacím jazyce.</>,
        <>Upravte Insertion sort tak, aby třídil <span>vzestupně nebo sestupně</span> na základě volitelného parametru.</>
    ]
}

const algoLecture6 = {
    id: "6",
    topic: "Selection sort",
    date: "27. 10. 2026",
    content: [
        <>Na hodině jsme podrobně probrali další třídicí algoritmus <span>Selection sort</span>. Nejprve jsme společně odvodili jeho <span>pseudokód</span> a následně jsme provedli <span>simulaci algoritmu</span> na konkrétním vstupu.</>,
        <>Obdobně jako v minulém týdnu by studenti měli být schopni <span>popsat princip Selection sortu, zapsat jeho pseudokód a sledovat jeho průběh na konkrétním vstupu</span>.</>
    ],
    tasks: [
        <>Naprogramujte <span>Selection sort</span> v libovolném programovacím jazyce.</>,
        <>Upravte Selection sort tak, aby fungoval výběrem <span>největšího prvku</span>.</>
    ]
}

const algoLecture7 = {
    id: "7",
    topic: "O-notace",
    date: "3. 11. 2026",
    content: [
        <>Na začátku hodiny studenti napsali <span>krátkou písemku na pseudokód</span>. Body z písemky a z odevzdaných domácích úkolů jsou k dispozici pod vaším osobním číslem na <a href={algoScoresUrl} target="_blank" rel="noopener noreferrer">tomto odkazu</a> (budu postupně dopňovat).</>,
        <>Zbytek hodiny jsme věnovali <span>základům O-notace</span>. Zavedli jsme <span>asymptotickou horní mez <MathJax inline>{"\\(O(g)\\)"}</MathJax></span>, <span>asymptotickou dolní mez <MathJax inline>{"\\(\\Omega(g)\\)"}</MathJax></span> a <span>asymptotickou oboustrannou (těsnou) mez <MathJax inline>{"\\(\\Theta(g)\\)"}</MathJax></span> pro funkci <MathJax inline>{"\\(g(n)\\)"}</MathJax>.</>,
        <>Studenti by měli <span>rozumět těmto základním pojmům a znát jejich formální definice i grafické znázornění</span>. Zároveň by měli být schopni <span>dokázat, že daná funkce patří do některé z uvedených tříd</span> (viz příklady ze cvičení a úkoly).</>,
        <>Na příští hodině budeme psát <span>první zápočtovou písemku</span>. Bude obsahovat úlohy na pseudokód, O-notaci a funkce, libovolnou teorii probíranou na přednášce nebo cvičení a také <span>důkaz některé z vlastností nebo vět o O-notaci</span> (viz slidy z přednášky nebo cvičebnice kolegy Baloga, kapitola 6; pozor, některá řešení úloh v ní obsahují chyby).</>,
        <>Protože O-notace patří mezi koncepčně náročnější témata, můžete mi <span>do soboty 7. 11. 2026 do 14:00</span> poslat e-mailem nebo přes Discord svá řešení úloh na O-notaci. Do nedělního večera se vám pokusím poslat zpětnou vazbu. <span>Úlohy nejsou povinné</span>, slouží pouze k procvičení.</>
    ],
    tasks: [
        <>Rozhodněte, zda platí následující tvrzení, a své rozhodnutí dokažte:
        <ul>
            <li><MathJax inline>{"\\(2n^2 - 4 \\in O(n^2)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(0.5n^3 \\in O(20n^2)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(n^2 \\in \\Omega(2n^2 - 4)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(2n^2 - 4 \\in \\Omega(n^2)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(n^2 + 3n \\in \\Theta(n^2)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(3n^2 + 5n + 1 \\in \\Theta(n^2)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(2n^3 - 10 \\in O(n^3)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(12 \\log n + 3n \\in \\Theta(n \\log n)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(\\frac{n^2 + 4n - 5}{n - 1} \\in O(n)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(n \\log n \\in O(n^2)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(2^{n+1} \\in O(2^n)\\)"}</MathJax></li>
            <li><MathJax inline>{"\\(2^{2n} \\in O(2^n)\\)"}</MathJax></li>
        </ul>
        Není nutné odevzdávat všechny příklady + některé jsme dělali na hodině.
        </>
    ]
}

const algoLecture8 = {
    id: "8",
    topic: "1. Zápočtová písemka",
    date: "10. 11. 2026",
    content: [],
    tasks: []
}

const algoLecture9 = {
    id: "9",
    topic: "Bubble sort a Quick sort",
    date: "24. 11. 2026",
    content: [
        <>Na začátku hodiny jsme si krátce zopakovali třídicí algoritmus <span>Bubble sort</span> a společně jsme odsimulovali jeho průběh na konkrétním vstupu.</>,
        <>Hlavním tématem hodiny byl algoritmus <span>Quick sort</span>, který patří mezi algoritmy typu <span>rozděl a panuj</span>. Nejprve jsme si intuitivně vysvětlili roli <span>pivota</span> a následně jsme prošli pseudokód funkcí <span>Quick-Sort a Partition</span>. Průběh funkce Partition i celého algoritmu jsme simulovali na několika vstupech. V závěru jsme se věnovali <span>časové složitosti</span>: v nejhorším případě (např. pro již setříděné pole) je <MathJax inline>{"\\(\\Theta(n^2)\\)"}</MathJax>, v nejlepším a průměrném případě <MathJax inline>{"\\(\\Theta(n \\log n)\\)"}</MathJax>.</>,
        <>Studenti by měli být schopni <span>popsat princip Quick sortu, odsimulovat průběh funkce Partition i celého algoritmu na konkrétním vstupu</span> a vysvětlit, kdy nastává nejhorší a kdy nejlepší případ.</>,
        <>Druhou část hodiny jsme věnovali <span>opravě první zápočtové písemky</span> a prošli jsme nejčastější chyby.</>
    ],
    tasks: [
        <>Naprogramujte <span>Bubble sort</span> v libovolném programovacím jazyce.</>,
        <>Upravte Bubble sort na tzv. <span>Cocktail shaker sort</span> (známý z přednášky). Průchody se střídají: každý sudý průchod prochází pole <span>zleva doprava</span> a každý lichý průchod <span>zprava doleva</span>.</>,
        <>Naprogramujte <span>Quick sort</span> v libovolném programovacím jazyce.</>,
        <>Upravte Quick sort na <span>hybridní třídění</span>. Funkci Quick-Sort přidejte parametr <span>hloubka</span>, který udává, kolik rekurzivních volání je nad aktuálním voláním (při prvním volání je hloubka 0 a každé další rekurzivní volání ji zvýší o 1). Pokud hloubka překročí zvolenou hranici <span>MaxDepth</span>, algoritmus už část pole <MathJax inline>{"\\(A[p..r]\\)"}</MathJax> dál nerozděluje, ale setřídí ji některým jednodušším algoritmem (Selection sort, Bubble sort nebo Insertion sort). Hranici zvolte například jako <MathJax inline>{"\\(2 \\lfloor \\log_2 n \\rfloor\\)"}</MathJax>, kde <MathJax inline>{"\\(n\\)"}</MathJax> je velikost celého pole. Vysvětlete, proč taková úprava chrání Quick sort před příliš hlubokou rekurzí v nejhorším případě.</>,
        <>Upravte Quick sort tak, aby používal <span>3-cestný Partition</span>. Ten rozdělí pole na tři části: prvky <span>menší než pivot</span>, prvky <span>rovné pivotu</span> a prvky <span>větší než pivot</span>. Rekurzivně se pak třídí jen první a třetí část. Porovnejte chování původního a upraveného algoritmu na poli, které obsahuje mnoho stejných prvků (např. samé dvojky).</>
    ]
}

const algoLecture10 = {
    id: "10",
    topic: "Heap sort a Merge sort",
    date: "1. 12. 2026",
    content: [
        <>Na hodině jsme probrali dva třídicí algoritmy, jejichž časová složitost v nejhorším případě je <MathJax inline>{"\\(O(n \\log n)\\)"}</MathJax>.</>,
        <>Nejprve jsme se věnovali algoritmu <span>Heap sort</span>. Zavedli jsme si <span>haldu</span> jako pole, které lze znázornit binárním stromem, a vlastnost max-haldy. Poté jsme prošli funkce <span>Max-Heapify, Build-Max-Heap a Heap-Sort</span> a jejich průběh jsme simulovali na konkrétním vstupu.</>,
        <>Ve druhé části hodiny jsme se věnovali algoritmu <span>Merge sort</span>, který pole rekurzivně rozdělí na poloviny, setřídí je a následně je <span>slije</span> funkcí Merge. Průběh jsme simulovali na konkrétních vstupech a ukázali si, proč je jeho časová složitost vždy <MathJax inline>{"\\(\\Theta(n \\log n)\\)"}</MathJax>. Zmínili jsme také, že Merge sort potřebuje pomocná pole, a proto <span>netřídí na místě</span>. Na závěr jsme Heap sort, Merge sort a Quick sort porovnali z hlediska časové složitosti a paměťových nároků.</>,
        <>Studenti by měli být schopni <span>popsat princip Heap sortu i Merge sortu, odsimulovat jejich průběh na konkrétním vstupu</span> a určit jejich časovou složitost. U Heap sortu by měli umět <span>rozhodnout, zda je dané pole max-halda</span>, a zakreslit ho jako binární strom.</>,
        <>Na příští hodině budeme psát <span>druhou zápočtovou písemku</span>. Bude obsahovat úlohy na probrané třídicí algoritmy (Insertion sort, Selection sort, Bubble sort, Quick sort, Merge sort a Heap sort), jejich simulaci na konkrétním vstupu, zápis v pseudokódu a určení časové složitosti.</>
    ],
    tasks: [
        <>Naprogramujte <span>Merge sort</span> v libovolném programovacím jazyce.</>,
        <>Upravte Merge sort na tzv. <span>k-cestný Merge sort</span>. Algoritmus dostane na vstupu kromě pole také číslo <MathJax inline>{"\\(k\\)"}</MathJax> a vstupní pole bude dělit na <MathJax inline>{"\\(k\\)"}</MathJax> částí místo na dvě. Vyzkoušejte nejprve <MathJax inline>{"\\(k = 3\\)"}</MathJax> a <MathJax inline>{"\\(k = 4\\)"}</MathJax>, a poté obecné <MathJax inline>{"\\(k\\)"}</MathJax>.</>,
        <>Naprogramujte <span>Heap sort</span> v libovolném programovacím jazyce.</>,
        <>Upravte Heap sort tak, aby kromě pole <MathJax inline>{"\\(A\\)"}</MathJax> dostal na vstupu i <span>porovnávací funkci</span>, podle které bude třídit. Funkce dostane dvě hodnoty stejného typu a vrátí hodnotu typu bool. Hlavička funkce může vypadat například takto: <code>def compare(a: int, b: int) -&gt; bool</code>.</>
    ]
}

const algoLectures = [
    algoLecture1,
    algoLecture2,
    algoLecture3,
    algoLecture4,
    algoLecture5,
    algoLecture6,
    algoLecture7,
    algoLecture8,
    algoLecture9,
    algoLecture10
]

/* --- Algoritmy - kurz ----------------------------------------------------- */
const algo = {
    id: "algo",
    title: "Algoritmizace",
    shortcut: "KMI/ALGO",
    description: "Základy algoritmizace - pojmy, třídící metody a další základní algoritmy.",
    semester: "Z",
    year: "2026/27",
    class: "LP-5002",
    time: "út 15:00 - 16:30",
    conditions: [
        <>Během semestru se budou psát <span>dvě zápočtové písemky:</span> první přibližně v polovině semestru, druhá na jeho konci. Pro obě písemky bude vypsán jeden společný opravný termín v zápočtovém týdnu. Jiná náhrada není možná.</>,
        <>K úspěšnému splnění zápočtu je nutné získat z každé písemky alespoň <span>3/4 bodů</span>.</>,
        <>Povoleny jsou <span>maximálně 3 absence</span>. V případě dlouhodobé nemoci nebo jiných komplikací mě prosím včas kontaktujte.</>,
        <>Body z písemek a odevzdaných domácích úkolů najdete pod svým osobním číslem v <a href={algoScoresUrl} target="_blank" rel="noopener noreferrer">této tabulce</a>.</>
    ],
    tasks: [
        <>Ke každému cvičení budou zadány doplňující úkoly.</>
    ],
    sources: algoSources,
    lectures: algoLectures
}

/* ==========================================================================
   KMI/WEB - TVOEBA WEBOVÝCH STRÁNEK
   ========================================================================== */

   /* --- web - zdroje ------------------------------------------------------ */
const webSources = [
    {name: "Stránky doc. Trnečky", url: "https://trnecka.inf.upol.cz/teaching/web/"}
]

/* --- web - zdroje ------------------------------------------------------ */
const webLecture1 = {
    id: "1",
    topic: "Úvodní cvičení",
    date: "18. 2. 2026"
}

const webLecture2 = {
    id: "2",
    topic: "Základy HTML a CSS",
    date: "25. 2. 2026"
}

const webLecture3 = {
    id: "3",
    topic: "Struktura a vizualizace webové stránky",
    date: "4. 3. 2026"
}

const webLecture4 = {
    id: "4",
    topic: "Dědičnost, kaskáda, specifičnost, BEM",
    date: "11. 3. 2026"
}

const webLecture5 = {
    id: "5",
    topic: "Grid",
    date: "18. 3. 2026"
}

const webLecture6 = {
    id: "6",
    topic: "Flex",
    date: "25. 3. 2026"
}

const webLecture7 = {
    id: "7",
    topic: "Pozicování",
    date: "1. 4. 2026"
}

const webLecture8 = {
    id: "8",
    topic: "Responzivní layout, písmo",
    date: "8. 4. 2026"
}

const webLecture9 = {
    id: "9",
    topic: "Seznamy, tabulky, formuláře",
    date: "15. 4. 2026"
}

const webLecture10 = {
    id: "10",
    topic: "Pokročilé CSS, zajímavosti",
    date: "29. 4. 2026"
}

const webLectures = [
    webLecture1,
    webLecture2,
    webLecture3,
    webLecture4,
    webLecture5,
    webLecture6,
    webLecture7,
    webLecture8,
    webLecture9,
    webLecture10
]


/* Web */
const web = {
    id: "web",
    title: "Tvorba webových stránek",
    shortcut: "KMI/WEB",
    description: "",
    semester: "L",
    year: "2025/26",
    class: "LP-5003",
    time: "út 15:00 - 16:30",
    conditions: [
        <>Získání zápočtu je podmíněno splněním dvou požadavků: úspěšným absolvováním všech písemek a vypracováním zápočtového projektu. Během semestru se budou psát <span>tři písemky</span> zaměřené na aktuálně probíraná témata. Z každé písemky bude možné získat určitý počet bodů. Pro získání zápočtu musí student ze všech písemek získat v součtu alespoň 65 % bodů. Současně je nutné vypracovat <span>zápočtový projekt</span>, který bude představen na začátku semestru.</>,
        <><span>Termíny písemek</span> - První písemka se bude psát na cvičení <span>11.3</span>. Druhá písemka se bude psát na cvičení <span>1.4.</span>(nejedná se o apríl, opravdu se bude psát)! Třetí písemka se bude psát na cvičení <span>22.4</span>. Pokud se na cvičení nemůžete z jakéhokoliv důvodu dostavit a písemku napsat, informujte mě dostatečně dopředu emailem. Následně Vám bude sdělen náhradní termín. Opravu písemky je možné napsat na posledním cvičení v zápočtovém týdnu (<span>6.5.</span>). Pokud se Vás oprava týká, napište mi, kterou písemku si chcete opravit (můžete klidně všechny).</>,
        <><span>Hodnocení zápočtového projektu</span> - Zápočtový projekt je hodnocen především z hlediska uplatnění znalostí a principů probíraných v průběhu celého kurzu. Cílem projektu není použití pokročilých nebo externích technologií, ale správná aplikace postupně nabývaných znalostí. Pro vypracování projektu není potřeba nic, co by nebylo zmíněno na přednáškách, cvičeních nebo ve studijních skriptech. Při hodnocení se posuzuje splnění zadání, přičemž výsledné řešení by se mělo co nejvíce podobat zadané předloze, dále kvalita a přehlednost zdrojového kódu, validita HTML dle validátoru W3C a (ideálně) dodržení metodiky BEM při zápisu tříd. Důraz je kladen na pochopení základních principů, nikoli na mechanické kopírování nebo nadbytečné rozšiřování řešení nad rámec kurzu.</>,
        <><span>Odevzdání zápočtového projektu</span> - Zápočtový projekt bude možné odevzdat v termínech, které budou vypsány v průběhu semestru. Celkem bude nabídnuto pět termínů, ve kterých lze projekt odevzdat. Pokud nebude řešení splňovat požadavky, bude vráceno k přepracování. Projekt lze odevzdat maximálně třikrát.</>
    ],
    tasks: [
        <>Na většině cvičení budou zadány dobrovolné úkoly, kterou slouží k procvičení aktuálně probíraného tématu. Část úkolů bude zaměřena na vypracování závěrečného projektu, proto je doporučeno se jim průběžně věnovat. Případné odevzdávání úkolů bude probíhat na hodině.</>
    ],
    sources: webSources,
    lectures: webLectures
}



const courses = [algo, web]

export { courses };

export function formatSemester(course) {
  const label = course.semester === "Z" ? "Zimní semestr" : "Letní semestr";
  return `${label} ${course.year}`;
}

export function formatLectureNumber(id) {
  return String(id).padStart(2, "0");
}