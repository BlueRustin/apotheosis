const bank=[
  {
    "id": "math-3d-geometry-001",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Collinearity by distance",
    "level": "Medium",
    "prompt": "Show that the points $(-2,3,5)$, $(1,2,3)$ and $(7,0,-1)$ are collinear.",
    "steps": [
      "Recognise: three points are collinear when the two smaller distances add up to the largest distance. || Name the points $A(-2,3,5)$, $B(1,2,3)$ and $C(7,0,-1)$.",
      "Derive the three distances: $AB=\\sqrt{(1+2)^2+(2-3)^2+(3-5)^2}=\\sqrt{9+1+4}=\\sqrt{14}$ units.",
      "$BC=\\sqrt{(7-1)^2+(0-2)^2+(-1-3)^2}=\\sqrt{36+4+16}=\\sqrt{56}=2\\sqrt{14}$ units.",
      "$AC=\\sqrt{(7+2)^2+(0-3)^2+(-1-5)^2}=\\sqrt{81+9+36}=\\sqrt{126}=3\\sqrt{14}$ units.",
      "Verify: $AB+BC=\\sqrt{14}+2\\sqrt{14}=3\\sqrt{14}=AC$. || So $B$ lies on the segment $AC$, and $A$, $B$, $C$ are collinear."
    ],
    "answer": "Collinear, with $AB=\\sqrt{14}$, $BC=2\\sqrt{14}$ and $AC=3\\sqrt{14}$ units",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.10 (also NCERT Class 11, Exercise 11.2 Q2)",
    "tags": [
      "Distance formula",
      "Collinearity test",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-002",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Right-angled triangle by distance",
    "level": "Medium",
    "prompt": "Verify that $(0,7,10)$, $(-1,6,6)$ and $(-4,9,6)$ are the vertices of a right-angled triangle.",
    "steps": [
      "Recognise: compute the squared side lengths and test Pythagoras. || Let $A(0,7,10)$, $B(-1,6,6)$ and $C(-4,9,6)$.",
      "Derive: $AB^2=(-1-0)^2+(6-7)^2+(6-10)^2=1+1+16=18$.",
      "$BC^2=(-4+1)^2+(9-6)^2+(6-6)^2=9+9+0=18$.",
      "$AC^2=(-4-0)^2+(9-7)^2+(6-10)^2=16+4+16=36$.",
      "Verify: $AB^2+BC^2=18+18=36=AC^2$. || By the converse of Pythagoras, the angle at $B$ is a right angle (and $AB=BC$, so it is also isosceles)."
    ],
    "answer": "Right-angled at $B$: $AB^2=BC^2=18$ and $AC^2=36$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.12 (also NCERT Class 11, Exercise 11.2 Q3(ii))",
    "tags": [
      "Distance formula",
      "Pythagoras converse",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-003",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Parallelogram by distance",
    "level": "Medium",
    "prompt": "Verify that $(-1,2,1)$, $(1,-2,5)$, $(4,-7,8)$ and $(2,-3,4)$ are the vertices of a parallelogram.",
    "steps": [
      "Recognise: take the vertices in order $A(-1,2,1)$, $B(1,-2,5)$, $C(4,-7,8)$, $D(2,-3,4)$ and show both pairs of opposite sides are equal.",
      "Derive: $AB=\\sqrt{(1+1)^2+(-2-2)^2+(5-1)^2}=\\sqrt{4+16+16}=6$ units.",
      "$BC=\\sqrt{(4-1)^2+(-7+2)^2+(8-5)^2}=\\sqrt{9+25+9}=\\sqrt{43}$ units.",
      "$CD=\\sqrt{(2-4)^2+(-3+7)^2+(4-8)^2}=\\sqrt{4+16+16}=6$ units.",
      "$DA=\\sqrt{(-1-2)^2+(2+3)^2+(1-4)^2}=\\sqrt{9+25+9}=\\sqrt{43}$ units.",
      "Verify: $AB=CD$ and $BC=DA$. In space this alone is not enough, so also check the diagonals bisect each other: midpoint of $AC$ is $\\left(\\frac32,-\\frac52,\\frac92\\right)$ and midpoint of $BD$ is the same point. || Hence $ABCD$ is a parallelogram. As a check, the diagonals are $AC=\\sqrt{155}$ and $BD=\\sqrt3$, which are unequal, so it is not a rectangle."
    ],
    "answer": "Parallelogram: $AB=CD=6$ units and $BC=DA=\\sqrt{43}$ units",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.13 (also NCERT Class 11, Exercise 11.2 Q3(iii))",
    "tags": [
      "Distance formula",
      "Opposite sides equal",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-004",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Locus: equidistant points",
    "level": "Medium",
    "prompt": "Find the equation of the set of points which are equidistant from the points $(1,2,3)$ and $(3,2,-1)$.",
    "steps": [
      "Recognise: let $P(x,y,z)$ be any point of the set, with $A(1,2,3)$ and $B(3,2,-1)$. Equidistant means $PA=PB$.",
      "Derive: $\\sqrt{(x-1)^2+(y-2)^2+(z-3)^2}=\\sqrt{(x-3)^2+(y-2)^2+(z+1)^2}$.",
      "Squaring both sides and cancelling $(y-2)^2$: $(x-1)^2+(z-3)^2=(x-3)^2+(z+1)^2$.",
      "Simplify: $x^2-2x+1+z^2-6z+9=x^2-6x+9+z^2+2z+1$, so $4x-8z=0$.",
      "Verify: the midpoint $(2,2,1)$ of $AB$ satisfies $2-2(1)=0$, as an equidistant point must."
    ],
    "answer": "$x-2z=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.14 (also NCERT Class 11, Exercise 11.2 Q4)",
    "tags": [
      "Locus",
      "Equidistant",
      "Squaring both sides"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-005",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Locus: fixed sum of distances",
    "level": "Hard",
    "prompt": "Find the equation of the set of points $P$, the sum of whose distances from $A(4,0,0)$ and $B(-4,0,0)$ is equal to $10$.",
    "steps": [
      "Recognise: let $P(x,y,z)$. The condition is $PA+PB=10$, so first isolate one distance: $PA=10-PB$.",
      "Derive: squaring both sides, $PA^2=100-20PB+PB^2$. || Now $PA^2-PB^2=(x-4)^2-(x+4)^2=-16x$, the $y^2$ and $z^2$ terms cancelling.",
      "So $-16x=100-20PB$, giving $20PB=100+16x$, that is $5PB=25+4x$.",
      "Square both sides again: $25\\left[(x+4)^2+y^2+z^2\\right]=(4x+25)^2$.",
      "Simplify: $25x^2+200x+400+25y^2+25z^2=16x^2+200x+625$, so $9x^2+25y^2+25z^2=225$.",
      "Verify: $(5,0,0)$ gives distances $1$ and $9$, and $(0,3,0)$ gives $5$ and $5$; both sums are $10$ and both points satisfy the equation. || No extraneous points arise: the equation forces $|x|\\le5$, so $25+4x>0$ as $5PB$ requires, and $PB=\\frac{25+4x}{5}\\le9\u003c10$, so $PA=10-PB$ is non-negative as required."
    ],
    "answer": "$9x^2+25y^2+25z^2=225$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.15 (also NCERT Class 11, Exercise 11.2 Q5)",
    "tags": [
      "Locus",
      "Sum of distances",
      "Squaring both sides",
      "Extraneous root check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-006",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Fourth vertex of a parallelogram",
    "level": "Medium",
    "prompt": "Three vertices of a parallelogram $ABCD$ are $A(3,-1,2)$, $B(1,2,-4)$ and $C(-1,1,2)$. Find the coordinates of the fourth vertex.",
    "steps": [
      "Recognise: in a parallelogram the diagonals bisect each other, so the midpoint of $AC$ equals the midpoint of $BD$. || Let $D=(a,b,c)$.",
      "Derive: midpoint of $AC$ is $\\left(\\frac{3-1}{2},\\frac{-1+1}{2},\\frac{2+2}{2}\\right)=(1,0,2)$.",
      "Midpoint of $BD$ is $\\left(\\frac{a+1}{2},\\frac{b+2}{2},\\frac{c-4}{2}\\right)$. Equating coordinates: $\\frac{a+1}{2}=1$, $\\frac{b+2}{2}=0$, $\\frac{c-4}{2}=2$.",
      "Simplify: $a=1$, $b=-2$ and $c=8$.",
      "Verify: the midpoint of $B(1,2,-4)$ and $D(1,-2,8)$ is $(1,0,2)$, matching the midpoint of $AC$."
    ],
    "answer": "$D(1,-2,8)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.17 (also NCERT Class 11, Miscellaneous Exercise Q1)",
    "tags": [
      "Midpoint formula",
      "Diagonals bisect each other"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-007",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Lengths of medians",
    "level": "Medium",
    "prompt": "Find the lengths of the medians of the triangle with vertices $A(0,0,6)$, $B(0,4,0)$ and $C(6,0,0)$.",
    "steps": [
      "Recognise: each median joins a vertex to the midpoint of the opposite side, so find the three midpoints first.",
      "Derive the midpoints: of $BC$ is $D\\left(\\frac{0+6}{2},\\frac{4+0}{2},\\frac{0+0}{2}\\right)=(3,2,0)$; of $CA$ is $E(3,0,3)$; of $AB$ is $F(0,2,3)$.",
      "Median from $A$: $AD=\\sqrt{(3-0)^2+(2-0)^2+(0-6)^2}=\\sqrt{9+4+36}=7$ units.",
      "Median from $B$: $BE=\\sqrt{(3-0)^2+(0-4)^2+(3-0)^2}=\\sqrt{9+16+9}=\\sqrt{34}$ units.",
      "Median from $C$: $CF=\\sqrt{(0-6)^2+(2-0)^2+(3-0)^2}=\\sqrt{36+4+9}=7$ units.",
      "Verify: two medians are equal, matching the equal sides $AB=CB=\\sqrt{52}$ opposite them."
    ],
    "answer": "Medians from $A$, $B$, $C$ are $7$, $\\sqrt{34}$ and $7$ units respectively",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.18 (also NCERT Class 11, Miscellaneous Exercise Q2)",
    "tags": [
      "Midpoint formula",
      "Distance formula",
      "Medians"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-008",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Locus: fixed sum of squared distances",
    "level": "Hard",
    "prompt": "If $A$ and $B$ are the points $(3,4,5)$ and $(-1,3,-7)$ respectively, find the equation of the set of points $P$ such that $PA^2+PB^2=k^2$, where $k$ is a constant.",
    "steps": [
      "Recognise: let $P(x,y,z)$. Write both squared distances directly, with no square roots to remove.",
      "Derive: $PA^2=(x-3)^2+(y-4)^2+(z-5)^2$ and $PB^2=(x+1)^2+(y-3)^2+(z+7)^2$.",
      "Add and expand: $(x^2-6x+9+x^2+2x+1)+(y^2-8y+16+y^2-6y+9)+(z^2-10z+25+z^2+14z+49)=k^2$.",
      "Simplify: $2x^2+2y^2+2z^2-4x-14y+4z+109=k^2$, so $x^2+y^2+z^2-2x-7y+2z=\\frac{k^2-109}{2}$.",
      "Verify: completing the square gives $(x-1)^2+\\left(y-\\frac72\\right)^2+(z+1)^2=\\frac{2k^2-161}{4}$, centred at the midpoint $\\left(1,\\frac72,-1\\right)$ of $AB$. || So real points exist only when $k^2\\ge\\frac{161}{2}$."
    ],
    "answer": "$x^2+y^2+z^2-2x-7y+2z=\\frac{k^2-109}{2}$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise on Chapter 11, Q4",
    "tags": [
      "Locus",
      "Squared distances",
      "Completing the square"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-009",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Collinearity with division ratio",
    "level": "Medium",
    "prompt": "Show that the three points $A(2,3,4)$, $B(-1,2,-3)$ and $C(-4,1,-10)$ are collinear, and find the ratio in which $C$ divides $AB$.",
    "steps": [
      "Recognise: use the distance test for collinearity first; the order of the points on the line then gives the ratio.",
      "Derive: $AB=\\sqrt{(-1-2)^2+(2-3)^2+(-3-4)^2}=\\sqrt{9+1+49}=\\sqrt{59}$ units.",
      "$BC=\\sqrt{(-4+1)^2+(1-2)^2+(-10+3)^2}=\\sqrt{9+1+49}=\\sqrt{59}$ units.",
      "$AC=\\sqrt{(-4-2)^2+(1-3)^2+(-10-4)^2}=\\sqrt{36+4+196}=\\sqrt{236}=2\\sqrt{59}$ units.",
      "Verify: $AB+BC=2\\sqrt{59}=AC$, so the points are collinear and $B$ lies between $A$ and $C$. || Hence $C$ is outside the segment $AB$, with $CA:CB=2\\sqrt{59}:\\sqrt{59}=2:1$."
    ],
    "answer": "Collinear; $C$ divides $AB$ externally in the ratio $2:1$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 12, Exercise 12.3, Long Answer Q18",
    "tags": [
      "Distance formula",
      "Collinearity test",
      "External division ratio",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-010",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Vertices from side midpoints",
    "level": "Hard",
    "prompt": "The midpoints of the sides of a triangle are $(1,5,-1)$, $(0,4,-2)$ and $(2,3,4)$. Find its vertices, and also find the centroid of the triangle.",
    "steps": [
      "Recognise: let the vertices be $A$, $B$, $C$, and take $D(1,5,-1)$, $E(0,4,-2)$, $F(2,3,4)$ as the midpoints of $BC$, $CA$, $AB$ respectively. || The midpoint formula gives $B+C=2D$, $C+A=2E$ and $A+B=2F$, coordinate by coordinate.",
      "Derive: adding the last two equations and subtracting the first gives $2A=2E+2F-2D$, so $A=E+F-D=(0+2-1,4+3-5,-2+4+1)=(1,2,3)$.",
      "Similarly $B=F+D-E=(2+1-0,3+5-4,4-1+2)=(3,4,5)$ and $C=D+E-F=(1+0-2,5+4-3,-1-2-4)=(-1,6,-7)$.",
      "Centroid: $\\left(\\frac{1+3-1}{3},\\frac{2+4+6}{3},\\frac{3+5-7}{3}\\right)=\\left(1,4,\\frac13\\right)$.",
      "Verify: the midpoint of $B(3,4,5)$ and $C(-1,6,-7)$ is $(1,5,-1)=D$, and likewise for the other two sides."
    ],
    "answer": "Vertices $(1,2,3)$, $(3,4,5)$, $(-1,6,-7)$; centroid $\\left(1,4,\\frac13\\right)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 12, Exercise 12.3, Long Answer Q19",
    "tags": [
      "Midpoint formula",
      "Simultaneous equations",
      "Centroid"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-011",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Isosceles triangle by distance",
    "level": "Medium",
    "prompt": "Verify that $(0,7,-10)$, $(1,6,-6)$ and $(4,9,-6)$ are the vertices of an isosceles triangle.",
    "steps": [
      "Recognise: compute the three side lengths; the triangle is isosceles when two of them are equal. || Let $A(0,7,-10)$, $B(1,6,-6)$ and $C(4,9,-6)$.",
      "Derive: $AB=\\sqrt{(1-0)^2+(6-7)^2+(-6+10)^2}=\\sqrt{1+1+16}=\\sqrt{18}$ units.",
      "$BC=\\sqrt{(4-1)^2+(9-6)^2+(-6+6)^2}=\\sqrt{9+9+0}=\\sqrt{18}$ units.",
      "$AC=\\sqrt{(4-0)^2+(9-7)^2+(-6+10)^2}=\\sqrt{16+4+16}=\\sqrt{36}=6$ units.",
      "Verify: since $AB=BC=\\sqrt{18}$, two sides are equal. || Hence $ABC$ is an isosceles triangle."
    ],
    "answer": "Isosceles, with $AB=BC=\\sqrt{18}$ units and $AC=6$ units",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.11 (also NCERT Class 11, Exercise 11.2 Q3(i), with the signs of the second and third points printed without minus signs on the slide)",
    "tags": [
      "Distance formula",
      "Isosceles triangle",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-3d-geometry-012",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Centroid at the origin",
    "level": "Medium",
    "prompt": "If the origin is the centroid of the triangle $PQR$ with vertices $P(2a,2,6)$, $Q(-4,3b,-10)$ and $R(8,14,2c)$, find the values of $a$, $b$ and $c$.",
    "steps": [
      "Recognise: the centroid is the average of the three vertices, and here it is the origin $(0,0,0)$.",
      "Derive: $(0,0,0)=\\left(\\frac{2a-4+8}{3},\\frac{2+3b+14}{3},\\frac{6-10+2c}{3}\\right)$. || Equate each coordinate to $0$.",
      "From $\\frac{2a+4}{3}=0$, $a=-2$. From $\\frac{3b+16}{3}=0$, $b=-\\frac{16}{3}$. From $\\frac{2c-4}{3}=0$, $c=2$.",
      "Verify: with these values the coordinate sums are $-4-4+8=0$, $2-16+14=0$ and $6-10+4=0$, so the centroid is the origin."
    ],
    "answer": "$a=-2$, $b=-\\frac{16}{3}$ and $c=2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.19 (also NCERT Class 11, Miscellaneous Exercise Q3)",
    "tags": [
      "Centroid",
      "Equating coordinates"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-001",
    "chapter": "Binomial Theorem",
    "topic": "Conjugate expansions",
    "level": "Medium",
    "prompt": "Find $(a+b)^4-(a-b)^4$. Hence evaluate $(\\sqrt3+\\sqrt2)^4-(\\sqrt3-\\sqrt2)^4$.",
    "steps": [
      "Expand both by Ushank Sir's $(a\\pm b)^n$ expansion and cancel the terms that occur with the same sign.||$(a+b)^4-(a-b)^4=2\\left[{}^4C_1a^3b+{}^4C_3ab^3\\right]$",
      "$=2(4a^3b+4ab^3)=8ab(a^2+b^2)$.",
      "Put $a=\\sqrt3,\\ b=\\sqrt2$: the value is $8\\sqrt3\\sqrt2\\,(3+2)=40\\sqrt6$."
    ],
    "answer": "$(a+b)^4-(a-b)^4=8ab(a^2+b^2)$; the required value is $40\\sqrt6$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 8 (also NCERT Exercise 7.1 Q11)",
    "tags": [
      "Conjugate cancellation",
      "Surd evaluation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-002",
    "chapter": "Binomial Theorem",
    "topic": "Conjugate expansions",
    "level": "Medium",
    "prompt": "Find $(x+1)^6+(x-1)^6$. Hence or otherwise evaluate $(\\sqrt2+1)^6+(\\sqrt2-1)^6$.",
    "steps": [
      "Expand both and add. The odd-power terms cancel and the even-power terms double.||$(x+1)^6+(x-1)^6=2\\left[x^6+{}^{6}C_2x^4+{}^{6}C_4x^2+1\\right]$",
      "Since ${}^{6}C_2={}^{6}C_4=15$, this is $2(x^6+15x^4+15x^2+1)$.",
      "Put $x=\\sqrt2$: $2\\left[8+15(4)+15(2)+1\\right]=2(99)=198$."
    ],
    "answer": "$(x+1)^6+(x-1)^6=2(x^6+15x^4+15x^2+1)$; the required value is $198$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 9 (also NCERT Exercise 7.1 Q12)",
    "tags": [
      "Conjugate cancellation",
      "Substitution"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-003",
    "chapter": "Binomial Theorem",
    "topic": "Conjugate expansions",
    "level": "Medium",
    "prompt": "Find the value of $\\left(a^2+\\sqrt{a^2-1}\\right)^4+\\left(a^2-\\sqrt{a^2-1}\\right)^4$, where $a^2\\ge 1$.",
    "steps": [
      "Use Ushank Sir's substitution: let $X=a^2$ and $Y=\\sqrt{a^2-1}$. Then the expression is $(X+Y)^4+(X-Y)^4$.",
      "Adding the two expansions, the odd powers of $Y$ cancel: $2\\left[X^4+{}^4C_2X^2Y^2+Y^4\\right]=2\\left[X^4+6X^2Y^2+Y^4\\right]$.",
      "Now $Y^2=a^2-1$, so this is $2\\left[a^8+6a^4(a^2-1)+(a^2-1)^2\\right]=2a^8+12a^6-10a^4-4a^2+2$."
    ],
    "answer": "$2a^8+12a^6-10a^4-4a^2+2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 10, set as homework (also NCERT Miscellaneous Exercise Q3)",
    "tags": [
      "Substitution",
      "Conjugate cancellation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-004",
    "chapter": "Binomial Theorem",
    "topic": "Trinomial expansion by grouping",
    "level": "Hard",
    "prompt": "Find the expansion of $(3x^2-2ax+3a^2)^3$ using the binomial theorem.",
    "steps": [
      "Group the trinomial into a binomial as on the slide: $\\left[(3x^2-2ax)+3a^2\\right]^3$. Put $A=3x^2-2ax$ and $B=3a^2$.||The expansion is $A^3+3A^2B+3AB^2+B^3$.",
      "$A^3=27x^6-54ax^5+36a^2x^4-8a^3x^3$ and $3A^2B=9a^2(9x^4-12ax^3+4a^2x^2)=81a^2x^4-108a^3x^3+36a^4x^2$.",
      "$3AB^2=27a^4(3x^2-2ax)=81a^4x^2-54a^5x$ and $B^3=27a^6$.",
      "Adding and collecting like terms gives $27x^6-54ax^5+117a^2x^4-116a^3x^3+117a^4x^2-54a^5x+27a^6$."
    ],
    "answer": "$27x^6-54ax^5+117a^2x^4-116a^3x^3+117a^4x^2-54a^5x+27a^6$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 7 (also NCERT Miscellaneous Exercise Q6)",
    "tags": [
      "Grouping a trinomial",
      "Expansion"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-005",
    "chapter": "Binomial Theorem",
    "topic": "Comparison using expansion",
    "level": "Medium",
    "prompt": "Using the binomial theorem, indicate which number is larger: $(1.1)^{10000}$ or $1000$.",
    "steps": [
      "Write $1.1=1+0.1$ and expand: $(1+0.1)^{10000}={}^{10000}C_0+{}^{10000}C_1(0.1)+$ further terms.",
      "Every further term is positive, since $0.1>0$. Hence $(1.1)^{10000}>1+10000(0.1)=1001$.",
      "Therefore $(1.1)^{10000}>1001>1000$."
    ],
    "answer": "$(1.1)^{10000}$ is larger.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 11 (also NCERT Exercise 7.1 Q10)",
    "tags": [
      "Positive terms",
      "Inequality"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-006",
    "chapter": "Binomial Theorem",
    "topic": "Divisibility by expansion",
    "level": "Medium",
    "prompt": "Show that $9^{n+1}-8n-9$ is divisible by $64$, whenever $n$ is a positive integer.",
    "steps": [
      "Write $9^{n+1}=(1+8)^{n+1}$ and expand.||$9^{n+1}=1+(n+1)8+{}^{n+1}C_2 8^2+{}^{n+1}C_3 8^3+\\cdots+8^{n+1}$.",
      "Every term from the third onwards contains $8^2=64$, so $9^{n+1}=1+8n+8+64m$ for some integer $m$.",
      "Hence $9^{n+1}-8n-9=64m$, which is divisible by $64$."
    ],
    "answer": "$9^{n+1}-8n-9=64m$ for an integer $m$, so it is divisible by $64$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 14 (also NCERT Exercise 7.1 Q13)",
    "tags": [
      "Write as 1 plus k",
      "Factor the common power"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-007",
    "chapter": "Binomial Theorem",
    "topic": "Remainder by expansion",
    "level": "Medium",
    "prompt": "Using the binomial theorem, prove that $6^n-5n$ always leaves remainder $1$ when divided by $25$, for a positive integer $n$.",
    "steps": [
      "Write $6^n=(1+5)^n$ and expand: $6^n=1+5n+{}^nC_2 5^2+{}^nC_3 5^3+\\cdots+5^n$ (for $n=1$ there are no terms after $5n$, and the result is checked directly).",
      "Every term from the third onwards contains $5^2=25$, so $6^n=1+5n+25m$ for some integer $m\\ge 0$.",
      "Thus $6^n-5n=25m+1$, so on division by $25$ the remainder is $1$."
    ],
    "answer": "$6^n-5n=25m+1$; the remainder on division by $25$ is $1$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 15",
    "tags": [
      "Write as 1 plus k",
      "Remainder"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-008",
    "chapter": "Binomial Theorem",
    "topic": "Factor proof by expansion",
    "level": "Medium",
    "prompt": "If $a$ and $b$ are distinct integers, prove that $a-b$ is a factor of $a^n-b^n$, whenever $n$ is a positive integer.",
    "steps": [
      "Write $a=(a-b)+b$, so $a^n=\\left[(a-b)+b\\right]^n$, and expand with first term $a-b$ and second term $b$.",
      "$a^n=(a-b)^n+n(a-b)^{n-1}b+\\cdots+n(a-b)b^{n-1}+b^n$.||Every term except the last contains the factor $a-b$.",
      "Hence $a^n-b^n=(a-b)m$, where $m$ is an integer because $a$, $b$ and all binomial coefficients are integers. So $a-b$ is a factor of $a^n-b^n$."
    ],
    "answer": "$a^n-b^n=(a-b)m$ for an integer $m$; hence $a-b$ is a factor of $a^n-b^n$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 16 (also NCERT Miscellaneous Exercise Q1)",
    "tags": [
      "Rewriting to expose a factor",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-009",
    "chapter": "Binomial Theorem",
    "topic": "Recognising a binomial sum",
    "level": "Medium",
    "prompt": "Prove that $\\sum_{r=0}^{n}3^r\\,{}^nC_r=4^n$.",
    "steps": [
      "Write the sum out: ${}^nC_0 3^0+{}^nC_1 3^1+{}^nC_2 3^2+\\cdots+{}^nC_n3^n$.",
      "This is exactly the expansion of $(1+3)^n$, read term by term from Ushank Sir's expansion with $a=1$, $b=3$.",
      "Therefore the sum equals $(1+3)^n=4^n$."
    ],
    "answer": "$\\sum_{r=0}^{n}3^r\\,{}^nC_r=(1+3)^n=4^n$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p. 13 (also NCERT Exercise 7.1 Q14)",
    "tags": [
      "Recognising the expansion",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-010",
    "chapter": "Binomial Theorem",
    "topic": "Trinomial expansion by grouping",
    "level": "Hard",
    "prompt": "Expand using the binomial theorem $\\left(1+\\dfrac{x}{2}-\\dfrac{2}{x}\\right)^4$, $x\\ne 0$.",
    "steps": [
      "Group the last two terms: $\\left[1+\\left(\\dfrac{x}{2}-\\dfrac{2}{x}\\right)\\right]^4$. Put $t=\\dfrac{x}{2}-\\dfrac{2}{x}$; the expansion is $1+4t+6t^2+4t^3+t^4$.",
      "$t^2=\\dfrac{x^2}{4}-2+\\dfrac{4}{x^2}$, $t^3=\\dfrac{x^3}{8}-\\dfrac{3x}{2}+\\dfrac{6}{x}-\\dfrac{8}{x^3}$ and $t^4=\\dfrac{x^4}{16}-x^2+6-\\dfrac{16}{x^2}+\\dfrac{16}{x^4}$, each by the same binomial expansion.",
      "Substituting and collecting like powers of $x$ gives $\\dfrac{x^4}{16}+\\dfrac{x^3}{2}+\\dfrac{x^2}{2}-4x-5+\\dfrac{16}{x}+\\dfrac{8}{x^2}-\\dfrac{32}{x^3}+\\dfrac{16}{x^4}$."
    ],
    "answer": "$\\dfrac{x^4}{16}+\\dfrac{x^3}{2}+\\dfrac{x^2}{2}-4x-5+\\dfrac{16}{x}+\\dfrac{8}{x^2}-\\dfrac{32}{x^3}+\\dfrac{16}{x^4}$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise on Chapter 7, Q5",
    "tags": [
      "Grouping a trinomial",
      "Collecting like terms"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-011",
    "chapter": "Binomial Theorem",
    "topic": "Comparison using expansion",
    "level": "Hard",
    "prompt": "Which is larger: $99^{50}+100^{50}$ or $101^{50}$?",
    "steps": [
      "Write $101=100+1$ and $99=100-1$ and expand both. Subtracting, the even-power terms cancel and the odd-power terms double, as in the conjugate method.",
      "$101^{50}-99^{50}=2\\left[{}^{50}C_1 100^{49}+{}^{50}C_3 100^{47}+\\cdots+{}^{50}C_{49}100\\right]$, and every term in the bracket is positive.",
      "The first term alone gives $2\\cdot 50\\cdot 100^{49}=100^{50}$, and the remaining terms are positive, so $101^{50}-99^{50}>100^{50}$, that is $101^{50}>99^{50}+100^{50}$."
    ],
    "answer": "$101^{50}$ is larger than $99^{50}+100^{50}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Section 8.2 Solved Examples, Example 13 (p. 137)",
    "tags": [
      "Conjugate cancellation",
      "Positive terms"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-012",
    "chapter": "Binomial Theorem",
    "topic": "Consecutive binomial coefficients",
    "level": "Hard",
    "prompt": "If $a_1,a_2,a_3,a_4$ are the coefficients of any four consecutive terms in the expansion of $(1+x)^n$, prove that $\\dfrac{a_1}{a_1+a_2}+\\dfrac{a_3}{a_3+a_4}=\\dfrac{2a_2}{a_2+a_3}$.",
    "steps": [
      "Let the four terms be $T_{r+1},T_{r+2},T_{r+3},T_{r+4}$. Then $a_1={}^nC_r,\\ a_2={}^nC_{r+1},\\ a_3={}^nC_{r+2},\\ a_4={}^nC_{r+3}$.",
      "Use ${}^nC_r+{}^nC_{r+1}={}^{n+1}C_{r+1}$ (adjacent entries of Pascal's triangle add). Then $\\dfrac{a_1}{a_1+a_2}=\\dfrac{{}^nC_r}{{}^{n+1}C_{r+1}}=\\dfrac{r+1}{n+1}$, and similarly $\\dfrac{a_3}{a_3+a_4}=\\dfrac{r+3}{n+1}$ and $\\dfrac{a_2}{a_2+a_3}=\\dfrac{r+2}{n+1}$.",
      "Hence the left side is $\\dfrac{(r+1)+(r+3)}{n+1}=\\dfrac{2(r+2)}{n+1}$, which equals $\\dfrac{2a_2}{a_2+a_3}$."
    ],
    "answer": "Both sides equal $\\dfrac{2(r+2)}{n+1}$, where $a_1={}^nC_r$; hence the identity holds.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Section 8.2 Solved Examples, Example 15 (pp. 138-139)",
    "tags": [
      "Pascal identity",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-013",
    "chapter": "Binomial Theorem",
    "topic": "Sums of coefficients",
    "level": "Medium",
    "prompt": "If $(1-x+x^2)^n=a_0+a_1x+a_2x^2+\\cdots+a_{2n}x^{2n}$, find $a_0+a_2+a_4+\\cdots+a_{2n}$.",
    "steps": [
      "Put $x=1$: $1=a_0+a_1+a_2+\\cdots+a_{2n}$.",
      "Put $x=-1$: $3^n=a_0-a_1+a_2-\\cdots+a_{2n}$, since $1-(-1)+(-1)^2=3$.",
      "Adding, the odd-index coefficients cancel: $1+3^n=2(a_0+a_2+\\cdots+a_{2n})$, so the required sum is $\\dfrac{3^n+1}{2}$."
    ],
    "answer": "$\\dfrac{3^n+1}{2}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Section 8.2 Solved Examples, Example 18 (p. 140), objective question restated without options",
    "tags": [
      "Substituting x equals 1 and minus 1",
      "Even coefficients"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-014",
    "chapter": "Binomial Theorem",
    "topic": "Coefficient in a product",
    "level": "Medium",
    "prompt": "Find the coefficient of $x$ in the expansion of $(1-3x+7x^2)(1-x)^{16}$.",
    "steps": [
      "Only the first two terms of $(1-x)^{16}$ can contribute to $x^1$ after multiplication: $(1-x)^{16}=1-16x+$ terms in $x^2$ and higher.",
      "Coefficient of $x$ in the product $=1\\cdot(-16)+(-3)\\cdot 1$; the $7x^2$ term cannot give $x^1$.",
      "Hence the coefficient is $-16-3=-19$."
    ],
    "answer": "$-19$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Section 8.3 Exercise, Short Answer Q3 (p. 142)",
    "tags": [
      "Keeping only needed terms",
      "Coefficient"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-015",
    "chapter": "Binomial Theorem",
    "topic": "Coefficients in arithmetic progression",
    "level": "Medium",
    "prompt": "If the coefficients of the second, third and fourth terms in the expansion of $(1+x)^{2n}$ are in arithmetic progression, show that $2n^2-9n+7=0$ ($n\\ge2$, so that the fourth term exists).",
    "steps": [
      "The three coefficients are ${}^{2n}C_1=2n$, ${}^{2n}C_2=\\dfrac{2n(2n-1)}{2}$ and ${}^{2n}C_3=\\dfrac{2n(2n-1)(2n-2)}{6}$.",
      "In an A.P. twice the middle term equals the sum of the other two: $2\\cdot\\dfrac{2n(2n-1)}{2}=2n+\\dfrac{2n(2n-1)(2n-2)}{6}$.",
      "Dividing by $2n$ gives $2n-1=1+\\dfrac{(2n-1)(n-1)}{3}$. Multiplying by $3$ and simplifying: $6n-3=2n^2-3n+4$, that is $2n^2-9n+7=0$."
    ],
    "answer": "$2n^2-9n+7=0$, as required.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Section 8.3 Exercise, Short Answer Q10 (p. 143)",
    "tags": [
      "Arithmetic progression",
      "Binomial coefficients"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-016",
    "chapter": "Binomial Theorem",
    "topic": "Odd and even terms",
    "level": "Hard",
    "prompt": "In the expansion of $(x+a)^n$, let $O$ be the sum of the terms in odd places and $E$ the sum of the terms in even places. Prove that (i) $O^2-E^2=(x^2-a^2)^n$ and (ii) $4OE=(x+a)^{2n}-(x-a)^{2n}$.",
    "steps": [
      "Adding the expansions of $(x+a)^n$ and $(x-a)^n$ doubles the odd-place terms and cancels the even-place terms; subtracting does the reverse. Hence $O+E=(x+a)^n$ and $O-E=(x-a)^n$.",
      "(i) $O^2-E^2=(O-E)(O+E)=(x-a)^n(x+a)^n=\\left[(x-a)(x+a)\\right]^n=(x^2-a^2)^n$.",
      "(ii) $4OE=(O+E)^2-(O-E)^2=(x+a)^{2n}-(x-a)^{2n}$."
    ],
    "answer": "(i) $O^2-E^2=(x^2-a^2)^n$ and (ii) $4OE=(x+a)^{2n}-(x-a)^{2n}$, as required.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Section 8.3 Exercise, Long Answer Q15 (pp. 143-144)",
    "tags": [
      "Odd and even places",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-017",
    "chapter": "Binomial Theorem",
    "topic": "Divisibility by expansion",
    "level": "Medium",
    "prompt": "Prove that $7^9+9^7$ is divisible by $64$.",
    "steps": [
      "Write both bases around $8$: $7^9=(8-1)^9$ and $9^7=(8+1)^7$, and expand each.",
      "In $(8-1)^9=-1+9\\cdot 8-$ terms each containing $8^2$; those later terms are all divisible by $64$, so $7^9\\equiv -1+72=71\\pmod{64}$.",
      "Similarly $9^7=(1+8)^7=1+7\\cdot 8+$ terms each containing $8^2$, so $9^7\\equiv 57\\pmod{64}$.",
      "Adding, $7^9+9^7\\equiv 71+57=128\\equiv 0\\pmod{64}$, so it is divisible by $64$."
    ],
    "answer": "$7^9+9^7\\equiv 0\\pmod{64}$; hence it is divisible by $64$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Section 8.3 Exercise, True/False Q35 (p. 146), restated as a proof",
    "tags": [
      "Write as 8 plus or minus 1",
      "Keeping terms below the divisor"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-018",
    "chapter": "Binomial Theorem",
    "topic": "Last digits by expansion",
    "level": "Medium",
    "prompt": "Find the last two digits of $3^{400}$.",
    "steps": [
      "$3^{400}=(3^4)^{100}=81^{100}=(80+1)^{100}$. Expand: $1+{}^{100}C_1(80)+{}^{100}C_2(80)^2+\\cdots+(80)^{100}$.",
      "The second term is $100\\cdot 80=8000$, divisible by $100$. Every later term contains $80^2=6400$, also divisible by $100$.",
      "Hence $3^{400}=1+100k$ for some integer $k$, so its last two digits are $01$."
    ],
    "answer": "The last two digits are $01$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Section 8.3 Exercise, True/False Q38 (p. 146), restated as a find question",
    "tags": [
      "Write as 1 plus k",
      "Last digits"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-019",
    "chapter": "Binomial Theorem",
    "topic": "Direct binomial expansion",
    "level": "Medium",
    "prompt": "Expand $\\left(\\dfrac{2}{x}-\\dfrac{x}{2}\\right)^5$ using the binomial theorem, where $x\\ne 0$.",
    "steps": [
      "Use Ushank Sir's $(a-b)^n$ expansion with $a=\\dfrac{2}{x}$, $b=\\dfrac{x}{2}$ and $n=5$.||$\\left(\\dfrac{2}{x}-\\dfrac{x}{2}\\right)^5={}^5C_0\\left(\\dfrac{2}{x}\\right)^5-{}^5C_1\\left(\\dfrac{2}{x}\\right)^4\\left(\\dfrac{x}{2}\\right)+{}^5C_2\\left(\\dfrac{2}{x}\\right)^3\\left(\\dfrac{x}{2}\\right)^2-{}^5C_3\\left(\\dfrac{2}{x}\\right)^2\\left(\\dfrac{x}{2}\\right)^3+{}^5C_4\\left(\\dfrac{2}{x}\\right)\\left(\\dfrac{x}{2}\\right)^4-{}^5C_5\\left(\\dfrac{x}{2}\\right)^5$.",
      "Put ${}^5C_0={}^5C_5=1$, ${}^5C_1={}^5C_4=5$ and ${}^5C_2={}^5C_3=10$, and simplify each term.||The terms are $\\dfrac{32}{x^5}$, $-\\dfrac{40}{x^3}$, $\\dfrac{20}{x}$, $-5x$, $\\dfrac{5x^3}{8}$ and $-\\dfrac{x^5}{32}$.",
      "Hence $\\left(\\dfrac{2}{x}-\\dfrac{x}{2}\\right)^5=\\dfrac{32}{x^5}-\\dfrac{40}{x^3}+\\dfrac{20}{x}-5x+\\dfrac{5x^3}{8}-\\dfrac{x^5}{32}$."
    ],
    "answer": "$\\dfrac{32}{x^5}-\\dfrac{40}{x^3}+\\dfrac{20}{x}-5x+\\dfrac{5x^3}{8}-\\dfrac{x^5}{32}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.4 (also NCERT Exercise 7.1 Q2)",
    "tags": [
      "Direct expansion",
      "Simplifying powers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-binomial-theorem-020",
    "chapter": "Binomial Theorem",
    "topic": "Approximation by expansion",
    "level": "Medium",
    "prompt": "Find an approximation of $(0.99)^5$ using the first three terms of its expansion.",
    "steps": [
      "Write $0.99=1-0.01$, as on the slide. The first three terms of $(1-0.01)^5$ are ${}^5C_0(1)^5(0.01)^0-{}^5C_1(1)^4(0.01)+{}^5C_2(1)^3(0.01)^2$.",
      "Put ${}^5C_0=1$, ${}^5C_1=5$ and ${}^5C_2=10$.||This gives $1-5(0.01)+10(0.0001)=1-0.05+0.001$.",
      "Hence $(0.99)^5\\approx 0.951$."
    ],
    "answer": "$(0.99)^5\\approx 0.951$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.12 (also NCERT Miscellaneous Exercise Q4)",
    "tags": [
      "First three terms",
      "Approximation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-001",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Powers of a complex number",
    "level": "Medium",
    "prompt": "If $z(2-i)=3+i$, find $z^{20}$.",
    "steps": [
      "First find $z$ by rationalising, as on the slide: $z=\\dfrac{3+i}{2-i}=\\dfrac{(3+i)(2+i)}{(2-i)(2+i)}=\\dfrac{5+5i}{5}=1+i$.",
      "Square before raising to a large power: $z^2=(1+i)^2=1+2i+i^2=2i$.||Then $z^{20}=(z^2)^{10}=(2i)^{10}=2^{10}i^{10}=2^{10}(i^2)^5=-2^{10}$."
    ],
    "answer": "$-2^{10}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.16",
    "tags": [
      "Rationalising",
      "Squaring first"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-002",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Powers of a complex number",
    "level": "Medium",
    "prompt": "Find the least positive integer $n$ for which $\\left(\\dfrac{1+i}{1-i}\\right)^n$ is real.",
    "steps": [
      "Rationalise the base first: $\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$.",
      "So the expression is $i^n$. Now $i^1=i$ is not real, while $i^2=-1$ is real.||Hence the least positive value is $n=2$."
    ],
    "answer": "$n=2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.23",
    "tags": [
      "Rationalising",
      "Powers of i"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-003",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Hard",
    "prompt": "If $a$ and $b$ are real numbers with $a^2+b^2=1$, find the value of $\\dfrac{1+b+ia}{1+b-ia}$ in standard form.",
    "steps": [
      "Rationalise by the conjugate of the denominator: $\\dfrac{(1+b)+ia}{(1+b)-ia}\\times\\dfrac{(1+b)+ia}{(1+b)+ia}=\\dfrac{(1+b)^2-a^2+2ai(1+b)}{(1+b)^2+a^2}$.",
      "Use $a^2+b^2=1$. The denominator is $1+2b+b^2+a^2=2(1+b)$, and the real part of the numerator is $1+2b+b^2-a^2=2b(1+b)$.||Cancelling $2(1+b)$ (so $b\\ne-1$; if $b=-1$ then $a=0$ and the given expression is undefined) gives $b+ia$."
    ],
    "answer": "$b+ia\\ (b\\ne-1)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.24",
    "tags": [
      "Rationalising",
      "Using the condition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-004",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Purely real condition",
    "level": "Medium",
    "prompt": "Find all real values of $\\alpha$ for which $\\dfrac{1-i\\sin\\alpha}{1+2i\\sin\\alpha}$ is purely real.",
    "steps": [
      "Rationalise: $\\dfrac{1-i\\sin\\alpha}{1+2i\\sin\\alpha}\\times\\dfrac{1-2i\\sin\\alpha}{1-2i\\sin\\alpha}=\\dfrac{1-2\\sin^2\\alpha-3i\\sin\\alpha}{1+4\\sin^2\\alpha}$.",
      "For a purely real number the imaginary part is zero: $\\dfrac{-3\\sin\\alpha}{1+4\\sin^2\\alpha}=0$, so $\\sin\\alpha=0$.||Hence $\\alpha=n\\pi$ for $n\\in\\mathbb{Z}$."
    ],
    "answer": "$\\alpha=n\\pi,\\ n\\in\\mathbb{Z}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.26",
    "tags": [
      "Rationalising",
      "Purely real"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-005",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Cube root relation",
    "level": "Hard",
    "prompt": "If $(x+iy)^{1/3}=a+ib$, where $x,y,a,b$ are real and $a\\ne0$, $b\\ne0$, show that $\\dfrac{x}{a}-\\dfrac{y}{b}=-2(a^2+b^2)$.",
    "steps": [
      "Cube both sides: $x+iy=(a+ib)^3=(a^3-3ab^2)+i(3a^2b-b^3)$.",
      "Compare parts: $x=a(a^2-3b^2)$ and $y=b(3a^2-b^2)$.||Hence $\\dfrac{x}{a}-\\dfrac{y}{b}=(a^2-3b^2)-(3a^2-b^2)=-2a^2-2b^2=-2(a^2+b^2)$."
    ],
    "answer": "$\\dfrac{x}{a}-\\dfrac{y}{b}=-2(a^2+b^2)$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.34",
    "tags": [
      "Cubing both sides",
      "Comparing parts"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-006",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Conjugate product",
    "level": "Hard",
    "prompt": "If $x-iy=\\sqrt{\\dfrac{a-ib}{c-id}}$, where $x,y,a,b,c,d$ are real and $c-id\\ne0$, prove that $(x^2+y^2)^2=\\dfrac{a^2+b^2}{c^2+d^2}$.",
    "steps": [
      "Square both sides first: $(x-iy)^2=\\dfrac{a-ib}{c-id}$. Taking conjugates, $(x+iy)^2=\\dfrac{a+ib}{c+id}$.",
      "Multiply: $\\left[(x-iy)(x+iy)\\right]^2=\\dfrac{(a-ib)(a+ib)}{(c-id)(c+id)}$.||Using $z\\bar{z}=|z|^2$ on each bracket gives $(x^2+y^2)^2=\\dfrac{a^2+b^2}{c^2+d^2}$."
    ],
    "answer": "$(x^2+y^2)^2=\\dfrac{a^2+b^2}{c^2+d^2}$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.46",
    "tags": [
      "Conjugate product",
      "Squaring first"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-007",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Conjugate and componendo",
    "level": "Hard",
    "prompt": "If $a+ib=\\dfrac{c+i}{c-i}$, where $a,b,c$ are real and $c-i\\ne0$, prove that $a^2+b^2=1$ and, when $a\\ne0$ and $c^2\\ne1$, that $\\dfrac{b}{a}=\\dfrac{2c}{c^2-1}$.",
    "steps": [
      "Taking conjugates, $a-ib=\\dfrac{c-i}{c+i}$. Multiplying the two equations gives $a^2+b^2=1$, exactly as in the conjugate-product method.",
      "Divide the first equation by the second: $\\dfrac{a+ib}{a-ib}=\\left(\\dfrac{c+i}{c-i}\\right)^2=\\dfrac{c^2-1+2ci}{c^2-1-2ci}$.",
      "Cancelling $i$ and inverting gives $\\dfrac{b}{a}=\\dfrac{2c}{c^2-1}$ when $b\\ne0$. If $b=0$ then $c=0$ and $a=-1$, and the formula still gives $\\dfrac{b}{a}=0=\\dfrac{2c}{c^2-1}$, so it holds in all cases allowed."
    ],
    "answer": "$a^2+b^2=1$ and $\\dfrac{b}{a}=\\dfrac{2c}{c^2-1}$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.49",
    "tags": [
      "Conjugate product",
      "Componendo and dividendo"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-008",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Modulus properties",
    "level": "Hard",
    "prompt": "If $\\alpha$ and $\\beta$ are different complex numbers with $|\\beta|=1$, find $\\left|\\dfrac{\\beta-\\alpha}{1-\\bar{\\alpha}\\beta}\\right|$.",
    "steps": [
      "Square the modulus using $z\\bar{z}=|z|^2$: $\\left|\\dfrac{\\beta-\\alpha}{1-\\bar{\\alpha}\\beta}\\right|^2=\\dfrac{(\\beta-\\alpha)(\\bar{\\beta}-\\bar{\\alpha})}{(1-\\bar{\\alpha}\\beta)(1-\\alpha\\bar{\\beta})}$.",
      "Expand both parts. Since $|\\beta|=1$, $\\beta\\bar{\\beta}=1$; the numerator is $1-\\beta\\bar{\\alpha}-\\alpha\\bar{\\beta}+\\alpha\\bar{\\alpha}$ and the denominator is the same expression.",
      "The denominator is not zero: if $1-\\bar{\\alpha}\\beta=0$ then $\\beta=1/\\bar{\\alpha}$, and $|\\beta|=1$ would force $\\beta=\\alpha$, contrary to the given condition.||Hence the squared modulus is $1$, and the modulus itself is $1$."
    ],
    "answer": "$1$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.50",
    "tags": [
      "Modulus",
      "Conjugate product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-009",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Locus",
    "level": "Medium",
    "prompt": "Show that the equation $|z+1-i|=|z-1+i|$ represents a straight line, and find its equation.",
    "steps": [
      "Put $z=x+iy$. Then $|(x+1)+(y-1)i|=|(x-1)+(y+1)i|$.",
      "Squaring: $(x+1)^2+(y-1)^2=(x-1)^2+(y+1)^2$. Expanding and cancelling $x^2+y^2+2$ gives $2x-2y=-2x+2y$.||Hence $4x-4y=0$, i.e. $x=y$, which is a straight line through the origin."
    ],
    "answer": "The line $x=y$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.53",
    "tags": [
      "Locus",
      "Standard form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-010",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Locus",
    "level": "Hard",
    "prompt": "Show that $\\left|\\dfrac{z-2}{z-3}\\right|=2$ represents a circle. Find its centre and radius.",
    "steps": [
      "Write $|z-2|=2|z-3|$ and put $z=x+iy$: $\\sqrt{(x-2)^2+y^2}=2\\sqrt{(x-3)^2+y^2}$.",
      "Squaring: $x^2-4x+4+y^2=4(x^2-6x+9+y^2)$, which simplifies to $3x^2+3y^2-20x+32=0$, or $x^2+y^2-\\dfrac{20}{3}x+\\dfrac{32}{3}=0$.",
      "Complete the square: $\\left(x-\\dfrac{10}{3}\\right)^2+y^2=\\dfrac{100}{9}-\\dfrac{32}{3}=\\dfrac{4}{9}$.||This is a circle with centre $\\left(\\dfrac{10}{3},0\\right)$ and radius $\\dfrac{2}{3}$."
    ],
    "answer": "Centre $\\left(\\dfrac{10}{3},0\\right)$, radius $\\dfrac{2}{3}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.55",
    "tags": [
      "Locus",
      "Completing the square"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-011",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Locus",
    "level": "Hard",
    "prompt": "If the real part of $\\dfrac{\\bar{z}+2}{\\bar{z}-1}$ is $4$, show that the locus of the point representing $z$ in the complex plane is a circle, and find its centre and radius.",
    "steps": [
      "Put $z=x+iy$, so $\\bar{z}=x-iy$ and $\\dfrac{\\bar{z}+2}{\\bar{z}-1}=\\dfrac{(x+2)-iy}{(x-1)-iy}$. Rationalising, its real part is $\\dfrac{(x+2)(x-1)+y^2}{(x-1)^2+y^2}$.",
      "Set this equal to $4$: $x^2+x-2+y^2=4\\left[(x-1)^2+y^2\\right]$, which simplifies to $3x^2+3y^2-9x+6=0$, i.e. $x^2+y^2-3x+2=0$.",
      "Complete the square: $\\left(x-\\dfrac{3}{2}\\right)^2+y^2=\\dfrac{1}{4}$.||So the locus is the circle with centre $\\left(\\dfrac{3}{2},0\\right)$ and radius $\\dfrac{1}{2}$, with the point $z=1$ excluded because the original fraction is undefined there."
    ],
    "answer": "Centre $\\left(\\dfrac{3}{2},0\\right)$, radius $\\dfrac{1}{2}$ ($z=1$ excluded)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.57 (homework slide)",
    "tags": [
      "Locus",
      "Real part",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-012",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Purely imaginary condition",
    "level": "Medium",
    "prompt": "If $\\dfrac{z-1}{z+1}$ is a purely imaginary number and $z\\ne-1$, find the value of $|z|$.",
    "steps": [
      "Put $z=x+iy$ and rationalise: $\\dfrac{(x-1)+iy}{(x+1)+iy}=\\dfrac{x^2+y^2-1}{(x+1)^2+y^2}+i\\dfrac{2y}{(x+1)^2+y^2}$.",
      "Purely imaginary means the real part is zero: $x^2+y^2-1=0$.||Hence $|z|^2=x^2+y^2=1$, so $|z|=1$."
    ],
    "answer": "$|z|=1$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.59",
    "tags": [
      "Standard form",
      "Purely imaginary"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-013",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Powers of i",
    "level": "Medium",
    "prompt": "Evaluate $\\left[i^{18}+\\left(\\dfrac{1}{i}\\right)^{25}\\right]^3$.",
    "steps": [
      "Reduce each power by the cycle of four: $i^{18}=(i^2)^9=(-1)^9=-1$, and $\\dfrac{1}{i}=-i$, so $\\left(\\dfrac{1}{i}\\right)^{25}=(-i)^{25}=-i$.",
      "The bracket is $-1-i$. Square first: $(-1-i)^2=2i$.||Then $(-1-i)^3=2i(-1-i)=2-2i$."
    ],
    "answer": "$2-2i$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q1 (Ch. 5 numbering in the 2022-23 edition; Ch. 4 in the rationalised reprint); also Ushank slide p.19",
    "tags": [
      "Powers of i",
      "Squaring first"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-014",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Locus",
    "level": "Hard",
    "prompt": "If $z=x+iy$ satisfies $z\\bar{z}+2(z+\\bar{z})+b=0$, where $b$ is real, show that the locus of $z$ is a circle, and state for which $b$ this holds.",
    "steps": [
      "Use $z\\bar{z}=x^2+y^2$ and $z+\\bar{z}=2x$, so the equation becomes $x^2+y^2+4x+b=0$.",
      "Complete the square: $(x+2)^2+y^2=4-b$.||This is a circle with centre $(-2,0)$ and radius $\\sqrt{4-b}$ when $b\u003c4$; for $b=4$ it is the single point $(-2,0)$, and for $b>4$ there are no points."
    ],
    "answer": "Centre $(-2,0)$, radius $\\sqrt{4-b}$, valid for $b\u003c4$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q8",
    "tags": [
      "Locus",
      "Completing the square"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-015",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Modulus equations",
    "level": "Hard",
    "prompt": "Solve the equation $|z|=z+1+2i$.",
    "steps": [
      "Put $z=x+iy$. Then $\\sqrt{x^2+y^2}=(x+1)+i(y+2)$. The left side is real, so comparing imaginary parts gives $y+2=0$, i.e. $y=-2$.",
      "Comparing real parts: $\\sqrt{x^2+4}=x+1$. This needs $x+1\\ge0$; squaring gives $x^2+4=x^2+2x+1$, so $x=\\dfrac{3}{2}$, which satisfies $x+1\\ge0$.||Hence $z=\\dfrac{3}{2}-2i$, and checking: $|z|=\\dfrac{5}{2}=z+1+2i$ in real value."
    ],
    "answer": "$z=\\dfrac{3}{2}-2i$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q11",
    "tags": [
      "Standard form",
      "Comparing parts",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-016",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Conjugate equations",
    "level": "Hard",
    "prompt": "Solve the equation $z^2=\\bar{z}$, where $z=x+iy$ with $x,y$ real.",
    "steps": [
      "Expand: $z^2=(x^2-y^2)+2ixy$ and $\\bar{z}=x-iy$. Comparing parts gives $x^2-y^2=x$ and $2xy=-y$.",
      "From $2xy=-y$, either $y=0$ or $x=-\\dfrac{1}{2}$. Case 1, $y=0$: then $x^2=x$, so $x=0$ or $x=1$, giving $z=0$ and $z=1$.",
      "Case 2, $x=-\\dfrac{1}{2}$: then $\\dfrac{1}{4}-y^2=-\\dfrac{1}{2}$, so $y^2=\\dfrac{3}{4}$ and $y=\\pm\\dfrac{\\sqrt{3}}{2}$.||Hence $z\\in\\left\\{0,\\ 1,\\ -\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}i,\\ -\\dfrac{1}{2}-\\dfrac{\\sqrt{3}}{2}i\\right\\}$, and each value checks in $z^2=\\bar{z}$."
    ],
    "answer": "$z=0,\\ 1,\\ -\\dfrac{1}{2}\\pm\\dfrac{\\sqrt{3}}{2}i$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Solved Example 3 (Short Answer Type)",
    "tags": [
      "Standard form",
      "Case work",
      "Comparing parts"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-017",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Equality of complex numbers",
    "level": "Medium",
    "prompt": "Find the real values of $x$ and $y$ if $(1-i)x+(1+i)y=1-3i$.",
    "steps": [
      "Expand and collect real and imaginary parts: $(x+y)+i(-x+y)=1-3i$.",
      "Comparing parts, $x+y=1$ and $-x+y=-3$. Adding gives $2y=-2$, so $y=-1$.||Then $x=1-y=2$."
    ],
    "answer": "$x=2,\\ y=-1$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.3",
    "tags": [
      "Comparing parts",
      "Simultaneous equations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-018",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Medium",
    "prompt": "Express $(-\\sqrt{3}+\\sqrt{-2})(2\\sqrt{3}-i)$ in the form $a+ib$.",
    "steps": [
      "Write $\\sqrt{-2}=\\sqrt{2}i$, so the product is $(-\\sqrt{3}+\\sqrt{2}i)(2\\sqrt{3}-i)$.",
      "Expanding: $-6+\\sqrt{3}i+2\\sqrt{6}i-\\sqrt{2}i^2=-6+\\sqrt{2}+(\\sqrt{3}+2\\sqrt{6})i$.||Hence it is $(\\sqrt{2}-6)+i(\\sqrt{3}+2\\sqrt{6})$."
    ],
    "answer": "$(\\sqrt{2}-6)+i(\\sqrt{3}+2\\sqrt{6})$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.5",
    "tags": [
      "Standard form",
      "Surds"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-019",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Powers of i",
    "level": "Medium",
    "prompt": "Evaluate $\\left[i^{19}+\\left(\\dfrac{1}{i}\\right)^{25}\\right]^2$.",
    "steps": [
      "Reduce by the cycle of four: $i^{19}=i^{18}\\cdot i=-i$, and $\\dfrac{1}{i}=-i$ so $\\left(\\dfrac{1}{i}\\right)^{25}=(-i)^{25}=-i$.",
      "The bracket is $-2i$.||Squaring, $(-2i)^2=4i^2=-4$."
    ],
    "answer": "$-4$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.10",
    "tags": [
      "Powers of i",
      "Cycle of four"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-020",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Powers of i",
    "level": "Medium",
    "prompt": "Evaluate $\\dfrac{i^{592}+i^{590}+i^{588}+i^{586}+i^{584}}{i^{582}+i^{580}+i^{578}+i^{576}+i^{574}}$.",
    "steps": [
      "Factor the lowest power from each part, as on the slide: numerator $=i^{584}(i^8+i^6+i^4+i^2+1)$ and denominator $=i^{574}(i^8+i^6+i^4+i^2+1)$.",
      "The brackets are equal and non-zero ($1-1+1-1+1=1$), so they cancel, leaving $i^{10}$.||Now $i^{10}=(i^2)^5=(-1)^5=-1$."
    ],
    "answer": "$-1$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.11",
    "tags": [
      "Powers of i",
      "Factorising"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-021",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Medium",
    "prompt": "Express $\\left(\\dfrac{1}{3}+3i\\right)^3$ in the form $a+ib$.",
    "steps": [
      "Use $(a+b)^3=a^3+b^3+3a^2b+3ab^2$ with $a=\\dfrac{1}{3}$ and $b=3i$, as on the slide: $\\dfrac{1}{27}+27i^3+3\\cdot\\dfrac{1}{9}\\cdot3i+3\\cdot\\dfrac{1}{3}\\cdot9i^2$.",
      "This is $\\dfrac{1}{27}-27i+i-9=\\left(\\dfrac{1}{27}-9\\right)-26i$.||Hence the value is $-\\dfrac{242}{27}-26i$."
    ],
    "answer": "$-\\dfrac{242}{27}-26i$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.13",
    "tags": [
      "Cube expansion",
      "Standard form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-022",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Powers of a complex number",
    "level": "Medium",
    "prompt": "Express $(1-i)^4$ in the form $a+ib$.",
    "steps": [
      "Square first: $(1-i)^2=1+i^2-2i=-2i$.",
      "Then $(1-i)^4=\\left[(1-i)^2\\right]^2=(-2i)^2=4i^2=-4$.||So the standard form is $-4+0i$."
    ],
    "answer": "$-4+0i$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.14",
    "tags": [
      "Squaring first",
      "Standard form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-023",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Powers of a complex number",
    "level": "Medium",
    "prompt": "Evaluate $(1+i)^8+(1-i)^8$.",
    "steps": [
      "Square first: $(1+i)^2=2i$ and $(1-i)^2=-2i$, so the expression is $(2i)^4+(-2i)^4$.",
      "Each term is $16i^4=16$.||Hence the sum is $32$."
    ],
    "answer": "$32$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.15",
    "tags": [
      "Squaring first",
      "Powers of i"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-024",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Medium",
    "prompt": "Express $\\dfrac{(3+i\\sqrt{5})(3-i\\sqrt{5})}{(\\sqrt{3}+\\sqrt{2}i)-(\\sqrt{3}-i\\sqrt{2})}$ in the form $a+ib$.",
    "steps": [
      "The numerator is $3^2-(i\\sqrt{5})^2=9+5=14$, and the denominator simplifies to $2\\sqrt{2}i$.",
      "So the value is $\\dfrac{14}{2\\sqrt{2}i}=\\dfrac{7}{\\sqrt{2}i}$. Rationalising, $\\dfrac{7}{\\sqrt{2}i}\\times\\dfrac{\\sqrt{2}i}{\\sqrt{2}i}=\\dfrac{7\\sqrt{2}i}{2i^2}=-\\dfrac{7\\sqrt{2}}{2}i$.||Hence it is $0-\\dfrac{7\\sqrt{2}}{2}i$."
    ],
    "answer": "$0-\\dfrac{7\\sqrt{2}}{2}i$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.17",
    "tags": [
      "Rationalising",
      "Standard form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-025",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Medium",
    "prompt": "If $\\left(\\dfrac{1+i}{1-i}\\right)^3-\\left(\\dfrac{1-i}{1+i}\\right)^3=x+iy$ with $x,y$ real, find $(x,y)$.",
    "steps": [
      "Rationalise each base first: $\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{2}=i$ and $\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$.",
      "So the expression is $i^3-(-i)^3=-i-i=-2i=0-2i$.||Comparing with $x+iy$ gives $x=0$ and $y=-2$."
    ],
    "answer": "$(x,y)=(0,-2)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.25",
    "tags": [
      "Rationalising",
      "Comparing parts"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-026",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Medium",
    "prompt": "Write $\\dfrac{1}{(1-\\cos\\theta)+i\\sin\\theta}$ in the form $a+ib$.",
    "steps": [
      "Rationalise by the conjugate of the denominator: $\\dfrac{(1-\\cos\\theta)-i\\sin\\theta}{(1-\\cos\\theta)^2+\\sin^2\\theta}=\\dfrac{(1-\\cos\\theta)-i\\sin\\theta}{2(1-\\cos\\theta)}$, provided $\\theta\\ne2n\\pi$.",
      "So the value is $\\dfrac{1}{2}-i\\dfrac{\\sin\\theta}{2(1-\\cos\\theta)}$. Using $\\sin\\theta=2\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2}$ and $1-\\cos\\theta=2\\sin^2\\dfrac{\\theta}{2}$, the fraction becomes $\\dfrac{1}{2}\\cot\\dfrac{\\theta}{2}$.||Hence it is $\\dfrac{1}{2}-\\dfrac{i}{2}\\cot\\dfrac{\\theta}{2}$ for $\\theta\\ne2n\\pi$."
    ],
    "answer": "$\\dfrac{1}{2}-\\dfrac{i}{2}\\cot\\dfrac{\\theta}{2}\\ (\\theta\\ne2n\\pi)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.27",
    "tags": [
      "Rationalising",
      "Trigonometric form",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-027",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Hard",
    "prompt": "If $x=\\cos\\alpha+i\\sin\\alpha$ and $y=\\cos\\beta+i\\sin\\beta$, prove that $\\dfrac{x-y}{x+y}=i\\tan\\left(\\dfrac{\\alpha-\\beta}{2}\\right)$.",
    "steps": [
      "Write $\\dfrac{x-y}{x+y}=\\dfrac{(\\cos\\alpha-\\cos\\beta)+i(\\sin\\alpha-\\sin\\beta)}{(\\cos\\alpha+\\cos\\beta)+i(\\sin\\alpha+\\sin\\beta)}$ and apply the sum-to-product formulae, as on the slide. The numerator becomes $2\\sin\\dfrac{\\alpha-\\beta}{2}\\left[-\\sin\\dfrac{\\alpha+\\beta}{2}+i\\cos\\dfrac{\\alpha+\\beta}{2}\\right]$ and the denominator $2\\cos\\dfrac{\\alpha-\\beta}{2}\\left[\\cos\\dfrac{\\alpha+\\beta}{2}+i\\sin\\dfrac{\\alpha+\\beta}{2}\\right]$.",
      "Factor $i$ from the bracket in the numerator: $-\\sin\\dfrac{\\alpha+\\beta}{2}+i\\cos\\dfrac{\\alpha+\\beta}{2}=i\\left[\\cos\\dfrac{\\alpha+\\beta}{2}+i\\sin\\dfrac{\\alpha+\\beta}{2}\\right]$, which cancels with the denominator bracket (when $x+y\\ne0$).||What remains is $i\\tan\\dfrac{\\alpha-\\beta}{2}$, as required."
    ],
    "answer": "$\\dfrac{x-y}{x+y}=i\\tan\\left(\\dfrac{\\alpha-\\beta}{2}\\right)$ (proved, for $x+y\\ne0$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide pp.28-29",
    "tags": [
      "Sum to product",
      "Trigonometric form",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-028",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Medium",
    "prompt": "Express $\\dfrac{1-i}{\\cos\\dfrac{\\pi}{3}+i\\sin\\dfrac{\\pi}{3}}$ in standard form.",
    "steps": [
      "Put in the values $\\cos\\dfrac{\\pi}{3}=\\dfrac{1}{2}$ and $\\sin\\dfrac{\\pi}{3}=\\dfrac{\\sqrt{3}}{2}$: the expression is $\\dfrac{1-i}{\\frac{1}{2}+i\\frac{\\sqrt{3}}{2}}=\\dfrac{2-2i}{1+\\sqrt{3}i}$, as begun on the slide.",
      "Rationalise: $\\dfrac{2-2i}{1+\\sqrt{3}i}\\times\\dfrac{1-\\sqrt{3}i}{1-\\sqrt{3}i}=\\dfrac{2-2\\sqrt{3}i-2i+2\\sqrt{3}i^2}{1+3}=\\dfrac{(2-2\\sqrt{3})-(2+2\\sqrt{3})i}{4}$.||Hence the standard form is $\\dfrac{1-\\sqrt{3}}{2}-\\dfrac{1+\\sqrt{3}}{2}i$."
    ],
    "answer": "$\\dfrac{1-\\sqrt{3}}{2}-\\dfrac{1+\\sqrt{3}}{2}i$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.30 (comment/homework slide)",
    "tags": [
      "Rationalising",
      "Standard form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-029",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Powers of a complex number",
    "level": "Medium",
    "prompt": "Evaluate $(1+i)^6+(1-i)^3$.",
    "steps": [
      "Square first in the first term: $(1+i)^6=\\left[(1+i)^2\\right]^3=(2i)^3=8i^3=-8i$.",
      "Expand the cube: $(1-i)^3=1-i^3-3i+3i^2=1+i-3i-3=-2-2i$.||Adding, the value is $-2-10i$."
    ],
    "answer": "$-2-10i$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.32",
    "tags": [
      "Squaring first",
      "Cube expansion"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-030",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Cube relation",
    "level": "Hard",
    "prompt": "If $(x+iy)^3=u+iv$, where $x,y,u,v$ are real and $x\\ne0$, $y\\ne0$, show that $\\dfrac{u}{x}+\\dfrac{v}{y}=4(x^2-y^2)$.",
    "steps": [
      "Expand the cube: $(x+iy)^3=(x^3-3xy^2)+i(3x^2y-y^3)$. Comparing parts, $u=x(x^2-3y^2)$ and $v=y(3x^2-y^2)$, as on the slide.",
      "Hence $\\dfrac{u}{x}=x^2-3y^2$ and $\\dfrac{v}{y}=3x^2-y^2$.||Adding gives $\\dfrac{u}{x}+\\dfrac{v}{y}=4x^2-4y^2=4(x^2-y^2)$."
    ],
    "answer": "$\\dfrac{u}{x}+\\dfrac{v}{y}=4(x^2-y^2)$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.33",
    "tags": [
      "Cubing both sides",
      "Comparing parts"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-031",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Algebra of complex numbers",
    "level": "Medium",
    "prompt": "If $a=\\cos\\theta+i\\sin\\theta$, find $\\dfrac{1+a}{1-a}$ in terms of $\\theta$.",
    "steps": [
      "Substitute: $\\dfrac{1+a}{1-a}=\\dfrac{(1+\\cos\\theta)+i\\sin\\theta}{(1-\\cos\\theta)-i\\sin\\theta}$. Rationalising as begun on the slide, multiply numerator and denominator by $(1-\\cos\\theta)+i\\sin\\theta$; the denominator becomes $(1-\\cos\\theta)^2+\\sin^2\\theta=2(1-\\cos\\theta)$ and the numerator $2i\\sin\\theta$.",
      "So $\\dfrac{1+a}{1-a}=i\\dfrac{\\sin\\theta}{1-\\cos\\theta}$ for $\\theta\\ne2n\\pi$. Using $\\sin\\theta=2\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2}$ and $1-\\cos\\theta=2\\sin^2\\dfrac{\\theta}{2}$ gives $i\\cot\\dfrac{\\theta}{2}$.||Hence $\\dfrac{1+a}{1-a}=i\\cot\\dfrac{\\theta}{2}$."
    ],
    "answer": "$i\\cot\\dfrac{\\theta}{2}\\ (\\theta\\ne2n\\pi)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.35 (comment/homework slide)",
    "tags": [
      "Rationalising",
      "Trigonometric form",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-032",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Conjugate",
    "level": "Medium",
    "prompt": "Find the conjugate of $\\dfrac{(3-2i)(2+3i)}{(1+2i)(2-i)}$.",
    "steps": [
      "Expand top and bottom: the numerator is $6+9i-4i-6i^2=12+5i$ and the denominator is $2-i+4i-2i^2=4+3i$.",
      "Rationalise: $\\dfrac{12+5i}{4+3i}\\times\\dfrac{4-3i}{4-3i}=\\dfrac{48-36i+20i-15i^2}{16+9}=\\dfrac{63-16i}{25}$.||Changing the sign of the imaginary part, the conjugate is $\\dfrac{63}{25}+\\dfrac{16}{25}i$."
    ],
    "answer": "$\\dfrac{63}{25}+\\dfrac{16}{25}i$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.39",
    "tags": [
      "Rationalising",
      "Conjugate"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-033",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Equality of complex numbers",
    "level": "Medium",
    "prompt": "Find the real numbers $x$ and $y$ if $(x-iy)(3+5i)$ is the conjugate of $-6-24i$.",
    "steps": [
      "The conjugate of $-6-24i$ is $-6+24i$. Expanding the left side, $(x-iy)(3+5i)=(3x+5y)+(5x-3y)i$.",
      "Comparing parts, $3x+5y=-6$ and $5x-3y=24$. Solving these together gives $x=3$ and $y=-3$, which check in both equations.||Hence $x=3,\\ y=-3$."
    ],
    "answer": "$x=3,\\ y=-3$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.42 (comment/homework slide)",
    "tags": [
      "Conjugate",
      "Comparing parts",
      "Simultaneous equations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-034",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Modulus",
    "level": "Medium",
    "prompt": "If $z_1=2-i$ and $z_2=1+i$, find $\\left|\\dfrac{z_1+z_2+1}{z_1-z_2+1}\\right|$.",
    "steps": [
      "Substitute: $z_1+z_2+1=(2-i)+(1+i)+1=4$ and $z_1-z_2+1=(2-i)-(1+i)+1=2-2i$, so the expression inside the modulus is $\\dfrac{4}{2-2i}=\\dfrac{2}{1-i}$.",
      "Rationalise: $\\dfrac{2}{1-i}\\times\\dfrac{1+i}{1+i}=\\dfrac{2(1+i)}{2}=1+i$.||Hence the modulus is $|1+i|=\\sqrt{2}$."
    ],
    "answer": "$\\sqrt{2}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.43",
    "tags": [
      "Rationalising",
      "Modulus"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-035",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Real and imaginary parts",
    "level": "Medium",
    "prompt": "Let $z_1=2-i$ and $z_2=-2+i$. Find (i) $\\operatorname{Re}\\left(\\dfrac{z_1z_2}{\\bar{z}_1}\\right)$ and (ii) $\\operatorname{Im}\\left(\\dfrac{1}{z_1\\bar{z}_2}\\right)$.",
    "steps": [
      "(i) $\\bar{z}_1=2+i$ and $z_1z_2=(2-i)(-2+i)=-3+4i$, so $\\dfrac{z_1z_2}{\\bar{z}_1}=\\dfrac{-3+4i}{2+i}\\times\\dfrac{2-i}{2-i}=\\dfrac{-2+11i}{5}$, whose real part is $-\\dfrac{2}{5}$.",
      "(ii) $\\bar{z}_2=-2-i$, so $z_1\\bar{z}_2=(2-i)(-2-i)=-5$ and $\\dfrac{1}{z_1\\bar{z}_2}=-\\dfrac{1}{5}$, which is real.||Hence (i) $-\\dfrac{2}{5}$ and (ii) $0$."
    ],
    "answer": "(i) $-\\dfrac{2}{5}$, (ii) $0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.44",
    "tags": [
      "Rationalising",
      "Conjugate",
      "Comparing parts"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-036",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Conjugate product",
    "level": "Medium",
    "prompt": "If $a+ib=\\dfrac{(x+i)^2}{2x^2+1}$, where $a,b,x$ are real, prove that $a^2+b^2=\\dfrac{(x^2+1)^2}{(2x^2+1)^2}$.",
    "steps": [
      "Taking conjugates, $a-ib=\\dfrac{(x-i)^2}{2x^2+1}$, since $2x^2+1$ is real.",
      "Multiplying, $a^2+b^2=(a+ib)(a-ib)=\\dfrac{\\left[(x+i)(x-i)\\right]^2}{(2x^2+1)^2}=\\dfrac{(x^2+1)^2}{(2x^2+1)^2}$.||This is the required result."
    ],
    "answer": "$a^2+b^2=\\dfrac{(x^2+1)^2}{(2x^2+1)^2}$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.47",
    "tags": [
      "Conjugate product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-037",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Conjugate product",
    "level": "Medium",
    "prompt": "If $(a+ib)(c+id)(e+if)(g+ih)=A+iB$, where all letters denote real numbers, show that $(a^2+b^2)(c^2+d^2)(e^2+f^2)(g^2+h^2)=A^2+B^2$.",
    "steps": [
      "Taking conjugates of both sides, $(a-ib)(c-id)(e-if)(g-ih)=A-iB$.",
      "Multiplying the two equations pairs each factor with its conjugate: $(a^2+b^2)(c^2+d^2)(e^2+f^2)(g^2+h^2)=(A+iB)(A-iB)=A^2+B^2$.||This proves the result."
    ],
    "answer": "$(a^2+b^2)(c^2+d^2)(e^2+f^2)(g^2+h^2)=A^2+B^2$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.48 (homework slide)",
    "tags": [
      "Conjugate product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-038",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Locus",
    "level": "Medium",
    "prompt": "Where does $z$ lie if $\\left|\\dfrac{z-5i}{z+5i}\\right|=1$?",
    "steps": [
      "Then $|z-5i|=|z+5i|$. Put $z=x+iy$: $|x+(y-5)i|=|x+(y+5)i|$.",
      "Squaring both sides, $x^2+(y-5)^2=x^2+(y+5)^2$, which simplifies to $-10y=10y$, so $y=0$.||Hence $z$ lies on the real axis ($z=x+0i$)."
    ],
    "answer": "On the real axis ($y=0$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.51",
    "tags": [
      "Locus",
      "Standard form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-039",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Locus",
    "level": "Hard",
    "prompt": "If $\\left|\\dfrac{z-2}{z+2}\\right|=\\dfrac{\\pi}{6}$, find the locus of $z$.",
    "steps": [
      "Write $6|z-2|=\\pi|z+2|$ and put $z=x+iy$: $6\\sqrt{(x-2)^2+y^2}=\\pi\\sqrt{(x+2)^2+y^2}$.",
      "Squaring both sides, $36\\left(x^2+y^2-4x+4\\right)=\\pi^2\\left(x^2+y^2+4x+4\\right)$, which rearranges to $(36-\\pi^2)(x^2+y^2)-(144+4\\pi^2)x+(144-4\\pi^2)=0$. The coefficients of $x^2$ and $y^2$ are equal, so this is a circle, as noted on the slide.",
      "Completing the square gives centre $\\left(\\dfrac{2(36+\\pi^2)}{36-\\pi^2},0\\right)$ and radius $\\dfrac{24\\pi}{36-\\pi^2}$.||Hence the locus is that circle."
    ],
    "answer": "Circle with centre $\\left(\\dfrac{2(36+\\pi^2)}{36-\\pi^2},0\\right)$ and radius $\\dfrac{24\\pi}{36-\\pi^2}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.54",
    "tags": [
      "Locus",
      "Completing the square"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-040",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Locus",
    "level": "Medium",
    "prompt": "The complex number $z$ satisfies $\\left|\\dfrac{i+z}{i-z}\\right|=1$. On which line does $z$ lie?",
    "steps": [
      "Then $|z+i|=|z-i|$. Put $z=x+iy$: $|x+(y+1)i|=|x+(y-1)i|$.",
      "Squaring both sides, $x^2+(y+1)^2=x^2+(y-1)^2$, which simplifies to $2y=-2y$, so $y=0$.||Hence $z$ lies on the $x$-axis (the real axis)."
    ],
    "answer": "On the $x$-axis ($y=0$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.56 (homework slide)",
    "tags": [
      "Locus",
      "Standard form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-041",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Conjugate equations",
    "level": "Medium",
    "prompt": "If $(1+i)z=(1-i)\\bar{z}$, show that $z=-i\\bar{z}$.",
    "steps": [
      "Rearrange to $\\dfrac{z}{\\bar{z}}=\\dfrac{1-i}{1+i}$ (for $\\bar{z}\\ne0$; if $\\bar{z}=0$ then $z=0$ and the result holds trivially).",
      "Rationalise: $\\dfrac{1-i}{1+i}\\times\\dfrac{1-i}{1-i}=\\dfrac{1+i^2-2i}{1-i^2}=\\dfrac{-2i}{2}=-i$.||Hence $\\dfrac{z}{\\bar{z}}=-i$, i.e. $z=-i\\bar{z}$."
    ],
    "answer": "$z=-i\\bar{z}$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.58",
    "tags": [
      "Rationalising",
      "Conjugate"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-complex-numbers-042",
    "chapter": "Complex Numbers and Quadratic Equations",
    "topic": "Argand plane",
    "level": "Medium",
    "prompt": "If $z_1=\\sqrt{3}+i\\sqrt{3}$ and $z_2=\\sqrt{3}+i$, find the quadrant in which $\\dfrac{z_1}{z_2}$ lies.",
    "steps": [
      "Rationalise: $\\dfrac{z_1}{z_2}=\\dfrac{\\sqrt{3}+\\sqrt{3}i}{\\sqrt{3}+i}\\times\\dfrac{\\sqrt{3}-i}{\\sqrt{3}-i}=\\dfrac{3-\\sqrt{3}i+3i-\\sqrt{3}i^2}{3-i^2}=\\dfrac{(3+\\sqrt{3})+(3-\\sqrt{3})i}{4}$.",
      "Both parts are positive, since $3>\\sqrt{3}$.||Hence $\\dfrac{z_1}{z_2}$ lies in the first quadrant."
    ],
    "answer": "First quadrant",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.60",
    "tags": [
      "Rationalising",
      "Argand plane"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-001",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Find the equation of the circle passing through the points $(4,1)$ and $(6,5)$ and whose centre is on the line $4x+y=16$.",
    "steps": [
      "Ushank Sir's method: take centre $(h,k)$ in $(x-h)^2+(y-k)^2=r^2$ and use both points.||$(4-h)^2+(1-k)^2=r^2$ and $(6-h)^2+(5-k)^2=r^2$",
      "Equate the two values of $r^2$; the squares in $h,k$ cancel.||$(4-h)^2+(1-k)^2=(6-h)^2+(5-k)^2\\Rightarrow h+2k=11$",
      "The centre also lies on $4x+y=16$, so $4h+k=16$. Solving with $h+2k=11$ gives $h=3,\\ k=4$.",
      "Now $r^2=(4-3)^2+(1-4)^2=10$. Verify with $(6,5)$: $(6-3)^2+(5-4)^2=10$.||$(x-3)^2+(y-4)^2=10$"
    ],
    "answer": "$(x-3)^2+(y-4)^2=10$, i.e. $x^2+y^2-6x-8y+15=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.10 (also NCERT Exercise 10.1 Q10)",
    "tags": [
      "Centre-radius form",
      "Equidistant centre",
      "Simultaneous equations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-002",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Find the equation of the circle with radius $5$ whose centre lies on the $x$-axis and which passes through the point $(2,3)$.",
    "steps": [
      "Centre on the $x$-axis means centre $(h,0)$; use $(x-h)^2+y^2=5^2$.",
      "Passing through $(2,3)$: $(2-h)^2+3^2=25$, so $(2-h)^2=16$.",
      "Keep both signs: $2-h=\\pm4$, giving $h=-2$ or $h=6$. Both centres are at distance $5$ from $(2,3)$, so both circles are valid."
    ],
    "answer": "$(x+2)^2+y^2=25$ or $(x-6)^2+y^2=25$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.11 (also NCERT Exercise 10.1 Q12)",
    "tags": [
      "Centre-radius form",
      "Case work",
      "Rejected roots check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-003",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Find the equation of the circle passing through $(0,0)$ and making intercepts $a$ and $b$ on the coordinate axes, where $a,b\\ne0$.",
    "steps": [
      "Intercepts $a,b$ mean the circle also passes through $(a,0)$ and $(0,b)$. Take centre $(h,k)$ in $(x-h)^2+(y-k)^2=r^2$.",
      "Through $(0,0)$: $h^2+k^2=r^2$. Through $(a,0)$: $(a-h)^2+k^2=r^2$, so $a^2-2ah=0$ and $h=\\frac a2$ (using $a\\ne0$).",
      "Similarly through $(0,b)$ gives $k=\\frac b2$. Hence centre is $\\left(\\frac a2,\\frac b2\\right)$ and $r^2=\\frac{a^2+b^2}{4}$.",
      "Expand and verify all three points satisfy it.||$\\left(x-\\frac a2\\right)^2+\\left(y-\\frac b2\\right)^2=\\frac{a^2+b^2}{4}$"
    ],
    "answer": "$x^2+y^2-ax-by=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.12 (also NCERT Exercise 10.1 Q13)",
    "tags": [
      "Centre-radius form",
      "Intercepts",
      "General parameters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-004",
    "chapter": "Conic Sections",
    "topic": "Ellipse",
    "level": "Medium",
    "prompt": "Find the equation of the ellipse with centre at $(0,0)$, major axis on the $y$-axis and passing through the points $(3,2)$ and $(1,6)$.",
    "steps": [
      "Major axis on the $y$-axis: Ushank Sir's vertical form $\\frac{x^2}{b^2}+\\frac{y^2}{a^2}=1$, $a>b$.",
      "Through $(3,2)$ and $(1,6)$: $\\frac{9}{b^2}+\\frac{4}{a^2}=1$ and $\\frac{1}{b^2}+\\frac{36}{a^2}=1$.",
      "Multiply the first equation by $9$ and subtract the second to eliminate $\\frac1{a^2}$: $\\frac{80}{b^2}=8$, so $b^2=10$.",
      "Then $\\frac{9}{10}+\\frac{4}{a^2}=1$ gives $a^2=40$. Check $a>b$ and verify $(1,6)$: $\\frac1{10}+\\frac{36}{40}=1$."
    ],
    "answer": "$\\frac{x^2}{10}+\\frac{y^2}{40}=1$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.32 (also NCERT Exercise 10.3 Q19)",
    "tags": [
      "Vertical ellipse",
      "Two-point substitution",
      "Elimination"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-005",
    "chapter": "Conic Sections",
    "topic": "Hyperbola",
    "level": "Hard",
    "prompt": "Find the equation of the hyperbola with foci $(0,\\pm\\sqrt{10})$ passing through $(2,3)$.",
    "steps": [
      "Foci on the $y$-axis: $\\frac{y^2}{a^2}-\\frac{x^2}{b^2}=1$, with Ushank Sir's relation $a^2+b^2=c^2=10$.",
      "Through $(2,3)$: $\\frac{9}{a^2}-\\frac{4}{b^2}=1$. Put $b^2=10-a^2$.||$\\frac{9}{a^2}-\\frac{4}{10-a^2}=1$",
      "Clear denominators: $9(10-a^2)-4a^2=a^2(10-a^2)$, i.e. $a^4-23a^2+90=0$, so $(a^2-5)(a^2-18)=0$.",
      "Reject $a^2=18$ because then $b^2=10-18\u003c0$. Hence $a^2=5,\\ b^2=5$. Verify: $\\frac95-\\frac45=1$."
    ],
    "answer": "$\\frac{y^2}{5}-\\frac{x^2}{5}=1$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.41 (also NCERT Exercise 10.4 Q15)",
    "tags": [
      "Vertical hyperbola",
      "ae equals c",
      "Quadratic in a squared",
      "Rejected root"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-006",
    "chapter": "Conic Sections",
    "topic": "Parabola",
    "level": "Medium",
    "prompt": "An arch is in the form of a parabola with its axis vertical. The arch is $10$ m high and $5$ m wide at the base. How wide is it $2$ m from the vertex of the parabola?",
    "steps": [
      "Vertex at the origin, axis vertical: $x^2=4ay$.",
      "At the base, height $10$ m and half-width $\\frac52$ m, so $\\left(\\frac52,10\\right)$ lies on it: $\\frac{25}{4}=40a$, giving $a=\\frac{5}{32}$ and $x^2=\\frac58y$.",
      "At $y=2$: $x^2=\\frac54$, so half-width $|x|=\\frac{\\sqrt5}{2}$ m. Full width is $2|x|=\\sqrt5$ m $\\approx2.24$ m."
    ],
    "answer": "$\\sqrt5$ m, approximately $2.24$ m",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.43 (also NCERT Miscellaneous Exercise Q2)",
    "tags": [
      "Parabola modelling",
      "Standard form",
      "Half-width"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-007",
    "chapter": "Conic Sections",
    "topic": "Ellipse",
    "level": "Medium",
    "prompt": "An arch is in the form of a semi-ellipse. It is $8$ m wide and $2$ m high at the centre. Find the height of the arch at a point $1.5$ m from one end.",
    "steps": [
      "Centre at the origin, major axis horizontal: semi-major axis $4$ m, semi-minor axis $2$ m, so $\\frac{x^2}{16}+\\frac{y^2}{4}=1$ with $y\\ge0$.",
      "A point $1.5$ m from one end has $x=4-1.5=2.5$ m from the centre. Let its height be $h$.",
      "$\\frac{(2.5)^2}{16}+\\frac{h^2}{4}=1\\Rightarrow\\frac{h^2}{4}=1-\\frac{25}{64}=\\frac{39}{64}$, so $h^2=\\frac{39}{16}$ and $h=\\frac{\\sqrt{39}}{4}$ m (positive root, height)."
    ],
    "answer": "$\\frac{\\sqrt{39}}{4}$ m, approximately $1.56$ m",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.44 (also NCERT Miscellaneous Exercise Q4)",
    "tags": [
      "Ellipse modelling",
      "Standard form",
      "Positive root"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-008",
    "chapter": "Conic Sections",
    "topic": "Parabola",
    "level": "Medium",
    "prompt": "The cable of a uniformly loaded suspension bridge hangs in the form of a parabola. The roadway, which is horizontal and $100$ m long, is supported by vertical wires attached to the cable, the longest wire being $30$ m and the shortest being $6$ m. Find the length of a supporting wire attached to the roadway $18$ m from the middle.",
    "steps": [
      "Put the vertex of the cable at the origin with axis vertical: $x^2=4ay$. The shortest wire ($6$ m) is at the middle.",
      "At an end, $x=50$ m and the cable is $30-6=24$ m above the vertex, so $(50,24)$ lies on the parabola: $2500=96a$.",
      "At $x=18$: $y=\\frac{18^2}{4a}=\\frac{324\\times24}{2500}=3.1104$ m above the vertex.",
      "Add the shortest wire: wire length $=6+3.1104=9.1104$ m $\\approx9.11$ m."
    ],
    "answer": "Approximately $9.11$ m",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.46 (also NCERT Miscellaneous Exercise Q3)",
    "tags": [
      "Parabola modelling",
      "Standard form",
      "Offset from vertex"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-009",
    "chapter": "Conic Sections",
    "topic": "Hyperbola",
    "level": "Medium",
    "prompt": "Find the equation of the hyperbola with foci $(\\pm3\\sqrt5,0)$ and latus rectum of length $8$.",
    "steps": [
      "Foci on the $x$-axis: $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ with $c=3\\sqrt5$, so $a^2+b^2=45$ (Ushank Sir's $ae=c=\\sqrt{a^2+b^2}$).",
      "Latus rectum $\\frac{2b^2}{a}=8$ gives $b^2=4a$.",
      "Substitute: $a^2+4a=45$, i.e. $a^2+4a-45=0$, so $a=5$ or $a=-9$. Reject $a\u003c0$; then $b^2=20$.",
      "Verify $c=\\sqrt{25+20}=3\\sqrt5$ and latus rectum $=\\frac{40}{5}=8$."
    ],
    "answer": "$\\frac{x^2}{25}-\\frac{y^2}{20}=1$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 10.4 Q12",
    "tags": [
      "Hyperbola latus rectum",
      "Quadratic in a",
      "Rejected root"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-010",
    "chapter": "Conic Sections",
    "topic": "Ellipse",
    "level": "Hard",
    "prompt": "A rod of length $12$ cm moves with its ends always touching the coordinate axes. Determine the equation of the locus of a point $P$ on the rod, which is $3$ cm from the end in contact with the $x$-axis.",
    "steps": [
      "Let the rod make angle $\\theta$ with the $x$-axis. Its ends are $A(12\\cos\\theta,0)$ and $B(0,12\\sin\\theta)$.",
      "$P$ is $3$ cm from $A$ along a $12$ cm rod, so $P=A+\\frac14(B-A)=(9\\cos\\theta,\\,3\\sin\\theta)$.",
      "Write $x=9\\cos\\theta,\\ y=3\\sin\\theta$. Then $\\frac{x^2}{81}+\\frac{y^2}{9}=\\cos^2\\theta+\\sin^2\\theta=1$.",
      "This is an ellipse with semi-axes $9$ and $3$ (the locus is the part traced as the rod moves in the first quadrant)."
    ],
    "answer": "$\\frac{x^2}{81}+\\frac{y^2}{9}=1$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q5",
    "tags": [
      "Locus",
      "Parametric point",
      "Ellipse"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-011",
    "chapter": "Conic Sections",
    "topic": "Parabola",
    "level": "Hard",
    "prompt": "An equilateral triangle is inscribed in the parabola $y^2=4ax$ ($a>0$), where one vertex is at the vertex of the parabola. Find the length of the side of the triangle.",
    "steps": [
      "By symmetry about the $x$-axis, the other vertices are $(x_1,y_1)$ and $(x_1,-y_1)$ with $y_1>0$, and $y_1^2=4ax_1$.",
      "The side between them is $2y_1$. Equilateral means distance from $(0,0)$ to $(x_1,y_1)$ also equals $2y_1$: $x_1^2+y_1^2=4y_1^2$, so $x_1^2=3y_1^2$.",
      "Using $y_1^2=4ax_1$: $x_1^2=12ax_1$. Since $x_1\\ne0$, $x_1=12a$. Then $y_1^2=48a^2$, so $y_1=4\\sqrt3\\,a$.",
      "Side $=2y_1=8\\sqrt3\\,a$."
    ],
    "answer": "$8\\sqrt3\\,a$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q8",
    "tags": [
      "Symmetry",
      "Latus rectum form",
      "Equilateral condition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-012",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Show that the point $(x,y)$ given by $x=\\frac{2at}{1+t^2}$ and $y=\\frac{a(1-t^2)}{1+t^2}$ lies on a circle for all real $t$ with $-1\\le t\\le1$, where $a$ is a given non-zero real number.",
    "steps": [
      "Compute $x^2+y^2$; the denominator $1+t^2$ is never zero for real $t$.||$x^2+y^2=\\frac{a^2\\left[4t^2+(1-t^2)^2\\right]}{(1+t^2)^2}$",
      "The numerator simplifies: $4t^2+1-2t^2+t^4=1+2t^2+t^4=(1+t^2)^2$.",
      "Hence $x^2+y^2=a^2$, independent of $t$: the point lies on the circle centre origin, radius $|a|$ (a genuine circle when $a\\ne0$)."
    ],
    "answer": "All such points satisfy $x^2+y^2=a^2$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q2 (Short Answer)",
    "tags": [
      "Proving",
      "Parametric point",
      "Algebraic simplification"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-013",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "If the lines $3x-4y+4=0$ and $6x-8y-7=0$ are tangents to a circle, find the radius of the circle.",
    "steps": [
      "Divide the second line by $2$: $3x-4y-\\frac72=0$. The two tangents are parallel, on opposite sides of the circle.",
      "Distance between parallel lines $=\\frac{\\left|4+\\frac72\\right|}{\\sqrt{3^2+4^2}}=\\frac{15/2}{5}=\\frac32$.",
      "For parallel tangents this distance is the diameter, so radius $=\\frac12\\cdot\\frac32=\\frac34$."
    ],
    "answer": "$\\frac34$ units",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q5 (Short Answer)",
    "tags": [
      "Tangency",
      "Distance between parallel lines",
      "Diameter"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-014",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Find the equation of a circle which touches both the axes and the line $3x-4y+8=0$ and lies in the third quadrant.",
    "steps": [
      "Touching both axes in the third quadrant: centre $(-r,-r)$, radius $r>0$, using Ushank Sir's centre-radius form.",
      "Tangency to the line means perpendicular distance from centre to line equals $r$: $\\frac{|-3r+4r+8|}{5}=r$, i.e. $|r+8|=5r$.",
      "Since $r>0$, $r+8=5r$ gives $r=2$; the other sign gives $r\u003c0$ and is rejected.",
      "Centre $(-2,-2)$, radius $2$. Verify distance to the line: $\\frac{|-6+8+8|}{5}=2$."
    ],
    "answer": "$(x+2)^2+(y+2)^2=4$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q6 (Short Answer)",
    "tags": [
      "Tangency",
      "Distance from point to line",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-015",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Find the equation of a circle concentric with the circle $x^2+y^2-6x+12y+15=0$ and having double its area.",
    "steps": [
      "Complete the square (Ushank Sir's method): $(x-3)^2+(y+6)^2=9+36-15=30$. Centre $(3,-6)$, radius squared $30$.",
      "Concentric means same centre. Double area means $R^2=2(30)=60$, since area is $\\pi R^2$.",
      "Hence $(x-3)^2+(y+6)^2=60$."
    ],
    "answer": "$x^2+y^2-6x+12y-15=0$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q10 (Short Answer)",
    "tags": [
      "Completing the square",
      "Concentric circles",
      "Area scaling"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-016",
    "chapter": "Conic Sections",
    "topic": "Ellipse",
    "level": "Medium",
    "prompt": "If the latus rectum of an ellipse is equal to half of its minor axis, find its eccentricity.",
    "steps": [
      "For $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ ($a>b$): latus rectum $=\\frac{2b^2}{a}$ and minor axis $=2b$, from Ushank Sir's ellipse table.",
      "Condition: $\\frac{2b^2}{a}=\\frac12(2b)=b$. Since $b>0$, divide by $b$: $\\frac{2b}{a}=1$, so $b=\\frac a2$.",
      "$e=\\sqrt{1-\\frac{b^2}{a^2}}=\\sqrt{1-\\frac14}=\\frac{\\sqrt3}{2}$, which is less than $1$ as required."
    ],
    "answer": "$e=\\frac{\\sqrt3}{2}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q11 (Short Answer)",
    "tags": [
      "Latus rectum",
      "Eccentricity",
      "Relation between a and b"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-017",
    "chapter": "Conic Sections",
    "topic": "Parabola",
    "level": "Medium",
    "prompt": "Find the coordinates of a point on the parabola $y^2=8x$ whose focal distance is $4$.",
    "steps": [
      "Compare with $y^2=4ax$: $a=2$, focus $(2,0)$, directrix $x=-2$.",
      "Focal distance equals distance to the directrix (parabola definition), so for point $(x,y)$: $x+2=4$, giving $x=2$.",
      "Then $y^2=16$, so $y=\\pm4$. Both points check: distance to $(2,0)$ is $4$."
    ],
    "answer": "$(2,4)$ and $(2,-4)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q16 (Short Answer)",
    "tags": [
      "Focal distance",
      "Directrix",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-018",
    "chapter": "Conic Sections",
    "topic": "Parabola",
    "level": "Medium",
    "prompt": "Find the length of the line segment joining the vertex of the parabola $y^2=4ax$ ($a>0$) and a point on the parabola where the line segment makes an angle $\\theta$ with the $x$-axis, $0\u003c\\theta\u003c\\frac{\\pi}{2}$.",
    "steps": [
      "Let the point be $P(x_1,y_1)$ on $y^2=4ax$. The segment from the vertex makes angle $\\theta$, so $y_1=x_1\\tan\\theta$.",
      "Substitute in the parabola: $x_1^2\\tan^2\\theta=4ax_1$. Since $x_1\\ne0$, $x_1=\\frac{4a}{\\tan^2\\theta}=4a\\cot^2\\theta$.",
      "Length $OP=\\frac{x_1}{\\cos\\theta}=4a\\cot^2\\theta\\sec\\theta=\\frac{4a\\cos\\theta}{\\sin^2\\theta}$."
    ],
    "answer": "$\\frac{4a\\cos\\theta}{\\sin^2\\theta}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q17 (Short Answer)",
    "tags": [
      "Parabola point",
      "Trigonometric condition",
      "Standard form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-019",
    "chapter": "Conic Sections",
    "topic": "Parabola",
    "level": "Medium",
    "prompt": "If the line $y=mx+1$ is tangent to the parabola $y^2=4x$, find the value of $m$.",
    "steps": [
      "Substitute the line in the parabola: $(mx+1)^2=4x$, i.e. $m^2x^2+(2m-4)x+1=0$.",
      "Tangency means equal roots, so discriminant is zero (for $m\\ne0$): $(2m-4)^2-4m^2=0\\Rightarrow16-16m=0$, so $m=1$.",
      "Check $m=0$: line $y=1$ meets $y^2=4x$ once but is parallel to the axis, not a tangent. For $m=1$ the point of contact is $(1,2)$."
    ],
    "answer": "$m=1$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q19 (Short Answer)",
    "tags": [
      "Tangency",
      "Discriminant",
      "Case check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-020",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Find the equation of a circle whose centre is $(3,-1)$ and which cuts off a chord of length $6$ units on the line $2x-5y+18=0$.",
    "steps": [
      "The perpendicular from the centre to a chord bisects the chord, so half-chord is $3$.",
      "Distance from $(3,-1)$ to the line: $d=\\frac{|6+5+18|}{\\sqrt{4+25}}=\\frac{29}{\\sqrt{29}}=\\sqrt{29}$.",
      "By Pythagoras in the triangle centre–chord midpoint–chord end: $r^2=d^2+3^2=29+9=38$.",
      "Hence $(x-3)^2+(y+1)^2=38$."
    ],
    "answer": "$(x-3)^2+(y+1)^2=38$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q25 (Long Answer)",
    "tags": [
      "Chord length",
      "Distance from point to line",
      "Pythagoras"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-021",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Hard",
    "prompt": "Find the equation of a circle of radius $5$ which is touching another circle $x^2+y^2-2x-4y-20=0$ at $(5,5)$.",
    "steps": [
      "Complete the square for the given circle: $(x-1)^2+(y-2)^2=25$. Centre $C(1,2)$, radius $5$; check $(5,5)$ is on it.",
      "The new centre lies on line $C$ to $(5,5)$, direction $(4,3)$, at distance $5$ (its radius) from the point of contact $(5,5)$.",
      "Unit direction is $\\left(\\frac45,\\frac35\\right)$, so new centre is $(5,5)\\pm5\\left(\\frac45,\\frac35\\right)=(9,8)$ or $(1,2)$.",
      "$(1,2)$ gives the original circle itself, not another circle, so reject it. New centre $(9,8)$, radius $5$."
    ],
    "answer": "$(x-9)^2+(y-8)^2=25$, i.e. $x^2+y^2-18x-16y+120=0$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q26 (Long Answer)",
    "tags": [
      "Touching circles",
      "Completing the square",
      "Case work",
      "Rejected case"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-022",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Hard",
    "prompt": "Find the equation of a circle passing through the point $(7,3)$, having radius $3$ units and whose centre lies on the line $y=x-1$.",
    "steps": [
      "Centre on $y=x-1$: write centre as $(h,h-1)$ in Ushank Sir's centre-radius form.",
      "Distance from centre to $(7,3)$ equals radius $3$: $(h-7)^2+(h-4)^2=9$.",
      "Expand: $2h^2-22h+56=0$, i.e. $h^2-11h+28=0$, so $h=4$ or $h=7$. Keep both; both satisfy the conditions.",
      "Centres $(4,3)$ and $(7,6)$, each radius $3$."
    ],
    "answer": "$(x-4)^2+(y-3)^2=9$ or $(x-7)^2+(y-6)^2=9$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q27 (Long Answer)",
    "tags": [
      "Centre on a line",
      "Quadratic",
      "Two circles"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-023",
    "chapter": "Conic Sections",
    "topic": "Ellipse",
    "level": "Hard",
    "prompt": "Find the equation of the set of all points the sum of whose distances from the points $(3,0)$ and $(9,0)$ is $12$.",
    "steps": [
      "Constant sum of distances from two foci is an ellipse: $2a=12$, so $a=6$. Centre is the midpoint of the foci, $(6,0)$; $2c=6$, so $c=3$.",
      "Check $a>c$, so a genuine ellipse exists. $b^2=a^2-c^2=36-9=27$.",
      "With centre shifted to $(6,0)$: $\\frac{(x-6)^2}{36}+\\frac{y^2}{27}=1$. Verify a vertex $(12,0)$: distances $9+3=12$."
    ],
    "answer": "$3x^2+4y^2-36x=0$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q29 (Long Answer)",
    "tags": [
      "Locus",
      "Ellipse definition",
      "Shifted centre"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-024",
    "chapter": "Conic Sections",
    "topic": "Ellipse",
    "level": "Hard",
    "prompt": "Find the equation of the set of all points whose distance from $(0,4)$ is $\\frac23$ of their distance from the line $y=9$.",
    "steps": [
      "Let $P(x,y)$. Condition: $\\sqrt{x^2+(y-4)^2}=\\frac23|y-9|$. Square both sides (both sides non-negative).",
      "$9\\left[x^2+(y-4)^2\\right]=4(y-9)^2$. Expand: $9x^2+9y^2-72y+144=4y^2-72y+324$.",
      "Simplify: $9x^2+5y^2=180$, i.e. $\\frac{x^2}{20}+\\frac{y^2}{36}=1$, an ellipse. Verify $(0,6)$: distance to $(0,4)$ is $2$, distance to $y=9$ is $3$, ratio $\\frac23$."
    ],
    "answer": "$9x^2+5y^2=180$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q30 (Long Answer)",
    "tags": [
      "Locus",
      "Focus-directrix ratio",
      "Squaring"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-025",
    "chapter": "Conic Sections",
    "topic": "Hyperbola",
    "level": "Hard",
    "prompt": "Show that the set of all points such that the absolute difference of their distances from $(4,0)$ and $(-4,0)$ is always equal to $2$ represents a hyperbola, and find its equation.",
    "steps": [
      "Constant absolute difference of distances from two foci is Ushank Sir's hyperbola definition: $2a=2$, so $a=1$; foci $(\\pm4,0)$ give $c=4$.",
      "Check $c>a$. Then $b^2=c^2-a^2=16-1=15$.",
      "Centre is the origin and transverse axis is the $x$-axis, so $\\frac{x^2}{1}-\\frac{y^2}{15}=1$. Verify vertex $(1,0)$: distances $3$ and $5$, difference $2$."
    ],
    "answer": "$\\frac{x^2}{1}-\\frac{y^2}{15}=1$, a hyperbola",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q31 (Long Answer)",
    "tags": [
      "Locus",
      "Hyperbola definition",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-026",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Hard",
    "prompt": "Find the equation of the circle circumscribing the triangle whose sides are the lines $y=x+2$, $3y=4x$ and $2y=3x$.",
    "steps": [
      "Vertices are pairwise intersections: $3y=4x$ with $2y=3x$ gives $(0,0)$; $y=x+2$ with $3y=4x$ gives $(6,8)$; $y=x+2$ with $2y=3x$ gives $(4,6)$.",
      "Take centre $(h,k)$ equidistant from the vertices (Ushank Sir's method). Equating distances to $(0,0)$ and $(6,8)$: $6h+8k=50$. Equating distances to $(0,0)$ and $(4,6)$: $4h+6k=26$.",
      "Solve: from these, $h=23,\\ k=-11$. Then $r^2=23^2+11^2=650$. Verify distance to $(6,8)$: $17^2+19^2=650$."
    ],
    "answer": "$(x-23)^2+(y+11)^2=650$, i.e. $x^2+y^2-46x+22y=0$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q42 (Fill in the Blanks, asked as find-the-equation)",
    "tags": [
      "Circumcircle",
      "Intersection of lines",
      "Equidistant centre"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-conic-sections-027",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Find the equations of the circles which pass through $(3,6)$ and touch both coordinate axes.",
    "steps": [
      "Touching both axes means the centre is $(\\pm r,\\pm r)$ with radius $r>0$ (Ushank Sir's centre-radius form). The three sign choices other than $(r,r)$ give $r^2-6r+45=0$, $r^2+6r+45=0$ or $r^2+18r+45=0$ on passing through $(3,6)$, none of which has a positive root, so the centre is $(r,r)$.",
      "Passing through $(3,6)$: $(3-r)^2+(6-r)^2=r^2$, i.e. $r^2-18r+45=0$, so $(r-3)(r-15)=0$.",
      "Keep both roots: $r=3$ (centre $(3,3)$) and $r=15$ (centre $(15,15)$). Both pass through $(3,6)$: check $0^2+3^2=9$ and $12^2+9^2=225$."
    ],
    "answer": "$(x-3)^2+(y-3)^2=9$ or $(x-15)^2+(y-15)^2=225$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Q48 (Objective Type, asked without options)",
    "tags": [
      "Tangency to axes",
      "Quadratic",
      "Two circles"
    ],
    "subject": "Mathematics"
  },
  {
    "answer": "The focus is $5$ cm from the vertex of the reflector",
    "chapter": "Conic Sections",
    "id": "math-conic-sections-028",
    "level": "Medium",
    "prompt": "If a parabolic reflector is $20$ cm in diameter and $5$ cm deep, find the focus.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.42 (also NCERT Miscellaneous Exercise Q1)",
    "steps": [
      "Put the vertex at the origin and the axis of the reflector on the $x$-axis, as Ushank Sir does: $y^2=4ax$.",
      "The rim is $5$ cm from the vertex (the depth) and its half-diameter is $\\frac{20}{2}=10$ cm, so the rim point $(5,10)$ lies on the parabola.",
      "Substitute: $10^2=4a(5)$, i.e. $100=20a$, so $a=5$.",
      "The focus of $y^2=4ax$ is $(a,0)=(5,0)$: it is $5$ cm from the vertex, in the plane of the rim."
    ],
    "tags": [
      "Parabola modelling",
      "Standard form",
      "Rim point"
    ],
    "topic": "Parabola",
    "subject": "Mathematics"
  },
  {
    "answer": "$18$ square units",
    "chapter": "Conic Sections",
    "id": "math-conic-sections-029",
    "level": "Medium",
    "prompt": "Find the area of the triangle formed by the lines joining the vertex of the parabola $x^2=12y$ to the ends of its latus rectum.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.45 (also NCERT Miscellaneous Exercise Q6)",
    "steps": [
      "Compare with $x^2=4ay$: $4a=12$, so $a=3$, as on Ushank Sir's slide.",
      "The latus rectum has length $4a=12$ and is the base of the triangle; its ends are $(\\pm6,3)$.",
      "The vertex is $(0,0)$, so the altitude from the vertex to the latus rectum (the line $y=3$) is $a=3$.",
      "Area $=\\frac12\\times\\text{base}\\times\\text{altitude}=\\frac12\\times12\\times3=18$ square units."
    ],
    "tags": [
      "Latus rectum",
      "Area of triangle",
      "Standard form"
    ],
    "topic": "Parabola",
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-001",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Hard",
    "prompt": "Find the derivative of $f(x)=x\\sin x$ from first principle.",
    "steps": [
      "First principle: $f'(x)=\\lim_{h\\to0}\\frac{(x+h)\\sin(x+h)-x\\sin x}{h}$||Use $\\sin(x+h)=\\sin x\\cos h+\\cos x\\sin h$, exactly as on the board.",
      "Numerator $=(x+h)(\\sin x\\cos h+\\cos x\\sin h)-x\\sin x$||$=x\\sin x(\\cos h-1)+x\\cos x\\sin h+h\\sin x\\cos h+h\\cos x\\sin h$.",
      "Divide by $h$: $f'(x)=\\lim_{h\\to0}\\left[x\\sin x\\cdot\\frac{\\cos h-1}{h}+x\\cos x\\cdot\\frac{\\sin h}{h}+\\sin x\\cos h+\\cos x\\sin h\\right]$.",
      "Standard limits: $\\frac{\\cos h-1}{h}\\to0$, $\\frac{\\sin h}{h}\\to1$, $\\cos h\\to1$, $\\sin h\\to0$.||So $f'(x)=0+x\\cos x+\\sin x+0$."
    ],
    "answer": "$f'(x)=x\\cos x+\\sin x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 33, first principle example $f(x)=x\\sin x$ (last slide)",
    "tags": [
      "First principle",
      "Standard trig limits",
      "Product form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-002",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Hard",
    "prompt": "Find the derivative of $f(x)=\\sec x$ from first principle, stating where it is defined.",
    "steps": [
      "$f$ is defined where $\\cos x\\ne0$. First principle: $f'(x)=\\lim_{h\\to0}\\frac{\\sec(x+h)-\\sec x}{h}=\\lim_{h\\to0}\\frac{1}{h}\\left(\\frac{1}{\\cos(x+h)}-\\frac{1}{\\cos x}\\right)$.",
      "$=\\lim_{h\\to0}\\frac{\\cos x-\\cos(x+h)}{h\\cos(x+h)\\cos x}$||Use $\\cos C-\\cos D=-2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$: numerator $=-2\\sin\\frac{2x+h}{2}\\sin\\frac{-h}{2}=2\\sin\\frac{2x+h}{2}\\sin\\frac{h}{2}$.",
      "$f'(x)=\\lim_{h\\to0}\\frac{\\sin\\frac{2x+h}{2}}{\\cos(x+h)\\cos x}\\cdot\\frac{\\sin(h/2)}{h/2}$ since $\\frac{2\\sin(h/2)}{h}=\\frac{\\sin(h/2)}{h/2}\\to1$.",
      "As $h\\to0$: $\\sin\\frac{2x+h}{2}\\to\\sin x$ and $\\cos(x+h)\\to\\cos x$.||$f'(x)=\\frac{\\sin x}{\\cos^2x}=\\sec x\\tan x$, for $\\cos x\\ne0$."
    ],
    "answer": "$f'(x)=\\sec x\\tan x\\ (\\cos x\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 31, first principle example 10, $f(x)=\\sec x$",
    "tags": [
      "First principle",
      "Domain check",
      "Standard trig limits"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-003",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Medium",
    "prompt": "Find the derivative of $f(x)=\\tan x$ from first principle, stating where it is defined.",
    "steps": [
      "Defined where $\\cos x\\ne0$. $f'(x)=\\lim_{h\\to0}\\frac{\\tan(x+h)-\\tan x}{h}=\\lim_{h\\to0}\\frac{1}{h}\\left(\\frac{\\sin(x+h)}{\\cos(x+h)}-\\frac{\\sin x}{\\cos x}\\right)$.",
      "Numerator over common denominator: $\\sin(x+h)\\cos x-\\cos(x+h)\\sin x=\\sin((x+h)-x)=\\sin h$.||So $f'(x)=\\lim_{h\\to0}\\frac{\\sin h}{h\\cos(x+h)\\cos x}$.",
      "$\\frac{\\sin h}{h}\\to1$ and $\\cos(x+h)\\to\\cos x$, giving $f'(x)=\\frac{1}{\\cos^2x}=\\sec^2x$."
    ],
    "answer": "$f'(x)=\\sec^2x\\ (\\cos x\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 32, first principle example 11, $f(x)=\\tan x$",
    "tags": [
      "First principle",
      "Domain check",
      "Standard trig limits"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-004",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Medium",
    "prompt": "Find the derivative of $f(x)=\\frac{2x+1}{x-1}$ from first principle, stating where it is defined.",
    "steps": [
      "Defined for $x\\ne1$. $f'(x)=\\lim_{h\\to0}\\frac{1}{h}\\left(\\frac{2(x+h)+1}{x+h-1}-\\frac{2x+1}{x-1}\\right)$.",
      "Combine: numerator $=(2x+2h+1)(x-1)-(2x+1)(x+h-1)$ over $(x+h-1)(x-1)$, all divided by $h$.||Expanding, every term cancels except $-3h$: numerator $=-3h$.",
      "$f'(x)=\\lim_{h\\to0}\\frac{-3h}{h(x+h-1)(x-1)}=\\lim_{h\\to0}\\frac{-3}{(x+h-1)(x-1)}=\\frac{-3}{(x-1)^2}$, for $x\\ne1$."
    ],
    "answer": "$f'(x)=\\frac{-3}{(x-1)^2}\\ (x\\ne1)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 29, first principle example 8, $f(x)=(2x+1)/(x-1)$",
    "tags": [
      "First principle",
      "Domain check",
      "Rational function"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-005",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Medium",
    "prompt": "Find the derivative of $f(x)=\\sqrt{x}$ from first principle, stating where the derivative exists.",
    "steps": [
      "$f'(x)=\\lim_{h\\to0}\\frac{\\sqrt{x+h}-\\sqrt{x}}{h}$. Rationalise the numerator: multiply top and bottom by $\\sqrt{x+h}+\\sqrt{x}$.",
      "$f'(x)=\\lim_{h\\to0}\\frac{(x+h)-x}{h(\\sqrt{x+h}+\\sqrt{x})}=\\lim_{h\\to0}\\frac{h}{h(\\sqrt{x+h}+\\sqrt{x})}=\\lim_{h\\to0}\\frac{1}{\\sqrt{x+h}+\\sqrt{x}}$.",
      "As $h\\to0$ this is $\\frac{1}{2\\sqrt{x}}$, which needs $x>0$ (at $x=0$ the difference quotient is unbounded, so no derivative there)."
    ],
    "answer": "$f'(x)=\\frac{1}{2\\sqrt{x}}\\ (x>0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 28, first principle example 7, $f(x)=\\sqrt{x}$",
    "tags": [
      "First principle",
      "Rationalisation",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-006",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Medium",
    "prompt": "Prove from first principle that the derivative of $f(x)=x^n$ is $nx^{n-1}$, where $n$ is a positive integer, using Ushank Sir's substitution.",
    "steps": [
      "$f'(x)=\\lim_{h\\to0}\\frac{(x+h)^n-x^n}{h}$. Put $x+h=\\theta$, so $h=\\theta-x$ and $h\\to0$ means $\\theta\\to x$, exactly as on the board.",
      "$f'(x)=\\lim_{\\theta\\to x}\\frac{\\theta^n-x^n}{\\theta-x}$.",
      "This is the standard algebraic limit $\\lim_{\\theta\\to x}\\frac{\\theta^n-x^n}{\\theta-x}=nx^{n-1}$.||Hence $f'(x)=nx^{n-1}$."
    ],
    "answer": "$f'(x)=nx^{n-1}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 27, first principle example 4, $f(x)=x^n$ with $x+h=\\theta$",
    "tags": [
      "First principle",
      "Proving",
      "Standard algebraic limit",
      "Substitution"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-007",
    "chapter": "Limits and Derivatives",
    "topic": "Product and chain rule",
    "level": "Hard",
    "prompt": "Differentiate $y=(x+a)^m(x+b)^n$ with respect to $x$, where $a,b$ are constants and $m,n$ are integers. Give the answer in factorised form.",
    "steps": [
      "Product rule, $y=uv$: $\\frac{dy}{dx}=u\\frac{dv}{dx}+v\\frac{du}{dx}$ with $u=(x+a)^m$, $v=(x+b)^n$.",
      "Chain step (power, power minus one, derivative of inside): $\\frac{du}{dx}=m(x+a)^{m-1}(1+0)$ and $\\frac{dv}{dx}=n(x+b)^{n-1}(1+0)$.",
      "$\\frac{dy}{dx}=(x+a)^m\\cdot n(x+b)^{n-1}+(x+b)^n\\cdot m(x+a)^{m-1}$.",
      "Take out $(x+a)^{m-1}(x+b)^{n-1}$: $\\frac{dy}{dx}=(x+a)^{m-1}(x+b)^{n-1}\\left[n(x+a)+m(x+b)\\right]$.",
      "Domain: this holds wherever $y$ is defined; if $m\\le0$ then $x\\ne-a$, and if $n\\le0$ then $x\\ne-b$."
    ],
    "answer": "$\\frac{dy}{dx}=(x+a)^{m-1}(x+b)^{n-1}\\left[n(x+a)+m(x+b)\\right]$ (where defined)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 15, direct-formula example 26, $y=(x+a)^m(x+b)^n$",
    "tags": [
      "Product rule",
      "Chain rule",
      "Factorisation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-008",
    "chapter": "Limits and Derivatives",
    "topic": "Product and chain rule",
    "level": "Medium",
    "prompt": "Differentiate $y=(x+3)^6(x-2)$ with respect to $x$ and factorise the answer.",
    "steps": [
      "Product rule: $\\frac{dy}{dx}=(x+3)^6\\frac{d}{dx}(x-2)+(x-2)\\frac{d}{dx}(x+3)^6$.",
      "Chain step: $\\frac{d}{dx}(x+3)^6=6(x+3)^5(1+0)$, and $\\frac{d}{dx}(x-2)=1$.||So $\\frac{dy}{dx}=(x+3)^6+(x-2)\\cdot6(x+3)^5$.",
      "Take out $(x+3)^5$: $\\frac{dy}{dx}=(x+3)^5\\left[(x+3)+6(x-2)\\right]=(x+3)^5(7x-9)$."
    ],
    "answer": "$\\frac{dy}{dx}=(x+3)^5(7x-9)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 13, direct-formula example 23, $y=(x+3)^6(x-2)$",
    "tags": [
      "Product rule",
      "Chain rule",
      "Factorisation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-009",
    "chapter": "Limits and Derivatives",
    "topic": "Chain rule",
    "level": "Medium",
    "prompt": "Differentiate $y=5\\sqrt{3\\sin x+\\cos x}$ with respect to $x$, stating where the derivative exists.",
    "steps": [
      "Write $y=5(3\\sin x+\\cos x)^{1/2}$. Root formula with chain step: $\\frac{dy}{dx}=\\frac{5}{2\\sqrt{3\\sin x+\\cos x}}\\cdot\\frac{d}{dx}(3\\sin x+\\cos x)$.",
      "Inside derivative: $3\\cos x-\\sin x$.||So $\\frac{dy}{dx}=\\frac{5(3\\cos x-\\sin x)}{2\\sqrt{3\\sin x+\\cos x}}=\\frac{15\\cos x-5\\sin x}{2\\sqrt{3\\sin x+\\cos x}}$.",
      "This needs $3\\sin x+\\cos x>0$; where it equals $0$ the root is defined but the derivative is not."
    ],
    "answer": "$\\frac{dy}{dx}=\\frac{15\\cos x-5\\sin x}{2\\sqrt{3\\sin x+\\cos x}}\\ (3\\sin x+\\cos x>0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 11, direct-formula example 18, $y=5\\sqrt{3\\sin x+\\cos x}$",
    "tags": [
      "Chain rule",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-010",
    "chapter": "Limits and Derivatives",
    "topic": "Quotient rule",
    "level": "Hard",
    "prompt": "Differentiate $y=\\frac{x}{\\sin^n x}$ with respect to $x$, where $n$ is a positive integer, and simplify.",
    "steps": [
      "Quotient rule $\\left(\\frac{u}{v}\\right)'=\\frac{v u'-u v'}{v^2}$ with $u=x$, $v=\\sin^n x$, defined where $\\sin x\\ne0$.",
      "Chain step: $v'=n\\sin^{n-1}x\\cdot\\cos x$ (power, power minus one, derivative of $\\sin x$).||$\\frac{dy}{dx}=\\frac{\\sin^n x\\cdot1-x\\cdot n\\sin^{n-1}x\\cos x}{\\sin^{2n}x}$.",
      "Take out $\\sin^{n-1}x$ in the numerator and cancel: $\\frac{dy}{dx}=\\frac{\\sin x-nx\\cos x}{\\sin^{n+1}x}$."
    ],
    "answer": "$\\frac{dy}{dx}=\\frac{\\sin x-nx\\cos x}{\\sin^{n+1}x}\\ (\\sin x\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 25, common-doubts example 30, $y=x/\\sin^n x$ (same question as NCERT Miscellaneous Exercise Q30)",
    "tags": [
      "Quotient rule",
      "Chain rule",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-011",
    "chapter": "Limits and Derivatives",
    "topic": "Quotient rule",
    "level": "Medium",
    "prompt": "Differentiate $y=\\frac{\\sin x+\\cos x}{\\sin x-\\cos x}$ with respect to $x$ and simplify fully.",
    "steps": [
      "Quotient rule with $u=\\sin x+\\cos x$, $v=\\sin x-\\cos x$; defined where $\\sin x\\ne\\cos x$.||$u'=\\cos x-\\sin x$, $v'=\\cos x+\\sin x$.",
      "$\\frac{dy}{dx}=\\frac{(\\sin x-\\cos x)(\\cos x-\\sin x)-(\\sin x+\\cos x)(\\cos x+\\sin x)}{(\\sin x-\\cos x)^2}$.",
      "Note $\\cos x-\\sin x=-(\\sin x-\\cos x)$, so numerator $=-(\\sin x-\\cos x)^2-(\\sin x+\\cos x)^2$||$=-(1-2\\sin x\\cos x)-(1+2\\sin x\\cos x)=-2$.",
      "$\\frac{dy}{dx}=\\frac{-2}{(\\sin x-\\cos x)^2}$."
    ],
    "answer": "$\\frac{dy}{dx}=\\frac{-2}{(\\sin x-\\cos x)^2}\\ (\\sin x\\ne\\cos x)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 19, direct-formula example 32, $y=(\\sin x+\\cos x)/(\\sin x-\\cos x)$ (same question as NCERT Miscellaneous Exercise Q17)",
    "tags": [
      "Quotient rule",
      "Trig identity",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-012",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of rational functions",
    "level": "Medium",
    "prompt": "Evaluate $\\lim_{x\\to3}\\frac{x^4-81}{2x^2-5x-3}$.",
    "steps": [
      "Direct substitution gives $\\frac{0}{0}$, so factorise. Numerator: $x^4-81=(x^2-9)(x^2+9)=(x-3)(x+3)(x^2+9)$.",
      "Denominator: $2x^2-5x-3=(x-3)(2x+1)$.||For $x\\ne3$ the factor $(x-3)$ cancels: expression $=\\frac{(x+3)(x^2+9)}{2x+1}$.",
      "Now substitute $x=3$: $\\frac{(6)(18)}{7}=\\frac{108}{7}$."
    ],
    "answer": "$\\frac{108}{7}$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q8",
    "tags": [
      "Factorisation",
      "0/0 form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-013",
    "chapter": "Limits and Derivatives",
    "topic": "Standard algebraic limit",
    "level": "Medium",
    "prompt": "Evaluate $\\lim_{z\\to1}\\frac{z^{1/3}-1}{z^{1/6}-1}$.",
    "steps": [
      "Substitution gives $\\frac{0}{0}$. Write $z^{1/3}=(z^{1/6})^2$, so numerator $=(z^{1/6})^2-1=(z^{1/6}-1)(z^{1/6}+1)$.",
      "For $z>0$, $z\\ne1$ (so the real sixth root is defined), cancel $(z^{1/6}-1)$: expression $=z^{1/6}+1$.",
      "As $z\\to1$, $z^{1/6}\\to1$, so the limit is $1+1=2$."
    ],
    "answer": "$2$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q10",
    "tags": [
      "Factorisation",
      "Fractional powers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-014",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Medium",
    "prompt": "Evaluate $\\lim_{x\\to0}\\frac{\\cos 2x-1}{\\cos x-1}$.",
    "steps": [
      "Both parts tend to $0$. Use $\\cos2x=2\\cos^2x-1$, so $\\cos2x-1=2\\cos^2x-2=2(\\cos x-1)(\\cos x+1)$.",
      "For $x$ near $0$, $x\\ne0$, $\\cos x-1\\ne0$, so cancel it: expression $=2(\\cos x+1)$.",
      "As $x\\to0$, $\\cos x\\to1$, giving $2(2)=4$."
    ],
    "answer": "$4$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q17",
    "tags": [
      "Trig identity",
      "Factorisation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-015",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Medium",
    "prompt": "Evaluate $\\lim_{x\\to0}\\frac{ax+x\\cos x}{b\\sin x}$, where $b\\ne0$.",
    "steps": [
      "Take out $x$ in the numerator: expression $=\\frac{x(a+\\cos x)}{b\\sin x}=\\frac{a+\\cos x}{b}\\cdot\\frac{x}{\\sin x}$.",
      "Standard limit $\\frac{\\sin x}{x}\\to1$, so $\\frac{x}{\\sin x}\\to1$; also $\\cos x\\to1$.",
      "Limit $=\\frac{a+1}{b}\\cdot1=\\frac{a+1}{b}$."
    ],
    "answer": "$\\frac{a+1}{b}$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q18",
    "tags": [
      "Standard trig limits"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-016",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Medium",
    "prompt": "Evaluate $\\lim_{x\\to0}\\frac{\\sin(ax+bx)}{ax+\\sin bx}$, where $a,b,a+b\\ne0$.",
    "steps": [
      "Divide numerator and denominator by $x$: expression $=\\frac{\\sin((a+b)x)/x}{a+\\sin(bx)/x}$.",
      "Write each part with the standard limit: $\\frac{\\sin((a+b)x)}{x}=(a+b)\\cdot\\frac{\\sin((a+b)x)}{(a+b)x}\\to a+b$, and $\\frac{\\sin bx}{x}=b\\cdot\\frac{\\sin bx}{bx}\\to b$.",
      "So the limit is $\\frac{a+b}{a+b}=1$, using $a+b\\ne0$."
    ],
    "answer": "$1$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q20",
    "tags": [
      "Standard trig limits",
      "Parameter condition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-017",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Medium",
    "prompt": "Evaluate $\\lim_{x\\to0}(\\operatorname{cosec}x-\\cot x)$.",
    "steps": [
      "Write in sine and cosine: $\\operatorname{cosec}x-\\cot x=\\frac{1}{\\sin x}-\\frac{\\cos x}{\\sin x}=\\frac{1-\\cos x}{\\sin x}$.",
      "Use $1-\\cos x=2\\sin^2\\frac{x}{2}$ and $\\sin x=2\\sin\\frac{x}{2}\\cos\\frac{x}{2}$: expression $=\\frac{2\\sin^2(x/2)}{2\\sin(x/2)\\cos(x/2)}=\\tan\\frac{x}{2}$ for $x\\ne0$ near $0$.",
      "As $x\\to0$, $\\tan\\frac{x}{2}\\to0$."
    ],
    "answer": "$0$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q21",
    "tags": [
      "Trig identity",
      "Half-angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-018",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Hard",
    "prompt": "Evaluate $\\lim_{x\\to\\pi/2}\\frac{\\tan 2x}{x-\\pi/2}$.",
    "steps": [
      "Put $x=\\frac{\\pi}{2}+h$, so $h\\to0$ and $2x=\\pi+2h$. Then $\\tan2x=\\tan(\\pi+2h)=\\tan2h$ since tangent has period $\\pi$.",
      "Expression $=\\frac{\\tan2h}{h}=2\\cdot\\frac{\\tan2h}{2h}=2\\cdot\\frac{\\sin2h}{2h}\\cdot\\frac{1}{\\cos2h}$.",
      "As $h\\to0$, $\\frac{\\sin2h}{2h}\\to1$ and $\\cos2h\\to1$, so the limit is $2$."
    ],
    "answer": "$2$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q22",
    "tags": [
      "Substitution",
      "Standard trig limits",
      "Periodicity"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-019",
    "chapter": "Limits and Derivatives",
    "topic": "One-sided limits",
    "level": "Medium",
    "prompt": "Suppose $f(x)=a+bx$ for $x\u003c1$, $f(x)=4$ for $x=1$, and $f(x)=b-ax$ for $x>1$. If $\\lim_{x\\to1}f(x)=f(1)$, what are the possible values of $a$ and $b$?",
    "steps": [
      "Left-hand limit: $\\lim_{x\\to1^-}(a+bx)=a+b$. Right-hand limit: $\\lim_{x\\to1^+}(b-ax)=b-a$.",
      "The limit exists and equals $f(1)=4$, so both one-sided limits equal $4$: $a+b=4$ and $b-a=4$.",
      "Adding: $2b=8$, so $b=4$; then $a=0$."
    ],
    "answer": "$a=0,\\ b=4$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q28",
    "tags": [
      "One-sided limits",
      "Piecewise function",
      "Parameter condition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-020",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of polynomials",
    "level": "Hard",
    "prompt": "Let $a_1,a_2,\\dots,a_n$ be fixed real numbers and $f(x)=(x-a_1)(x-a_2)\\cdots(x-a_n)$. What is $\\lim_{x\\to a_1}f(x)$? For $a\\ne a_1,a_2,\\dots,a_n$, compute $\\lim_{x\\to a_1}\\frac{f(x)}{x-a_1}$.",
    "steps": [
      "$f$ is a polynomial, so its limit at $a_1$ is its value there: $f(a_1)=0$ because the factor $(x-a_1)$ vanishes. So $\\lim_{x\\to a_1}f(x)=0$.",
      "For $x\\ne a_1$, cancel the factor $(x-a_1)$: $\\frac{f(x)}{x-a_1}=(x-a_2)(x-a_3)\\cdots(x-a_n)$, again a polynomial.",
      "Substitute $x=a_1$: limit $=(a_1-a_2)(a_1-a_3)\\cdots(a_1-a_n)$."
    ],
    "answer": "$0$ and $(a_1-a_2)(a_1-a_3)\\cdots(a_1-a_n)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q29",
    "tags": [
      "Polynomial limit",
      "Factorisation",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-021",
    "chapter": "Limits and Derivatives",
    "topic": "Algebra of limits",
    "level": "Medium",
    "prompt": "If $\\lim_{x\\to1}\\frac{f(x)-2}{x^2-1}=\\pi$, evaluate $\\lim_{x\\to1}f(x)$.",
    "steps": [
      "Write $f(x)-2=\\frac{f(x)-2}{x^2-1}\\cdot(x^2-1)$ for $x\\ne1$.",
      "Take limits: $\\lim_{x\\to1}(f(x)-2)=\\pi\\cdot\\lim_{x\\to1}(x^2-1)=\\pi\\cdot0=0$, by the product rule for limits.",
      "So $\\lim_{x\\to1}f(x)=2$. The value $\\pi$ does not survive because it is multiplied by a factor tending to $0$."
    ],
    "answer": "$2$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.1, Q31",
    "tags": [
      "Algebra of limits",
      "Non-obvious first move"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-022",
    "chapter": "Limits and Derivatives",
    "topic": "Derivatives of polynomials",
    "level": "Medium",
    "prompt": "For $f(x)=\\frac{x^{100}}{100}+\\frac{x^{99}}{99}+\\cdots+\\frac{x^2}{2}+x+1$, prove that $f'(1)=100f'(0)$.",
    "steps": [
      "Differentiate term by term (power rule): $f'(x)=x^{99}+x^{98}+\\cdots+x+1$, since $\\frac{d}{dx}\\frac{x^k}{k}=x^{k-1}$ and the constant $1$ differentiates to $0$.",
      "At $x=1$: $f'(1)=1+1+\\cdots+1$ with $100$ terms $=100$.",
      "At $x=0$: every term with a positive power of $x$ vanishes, leaving $f'(0)=1$.||Hence $f'(1)=100=100f'(0)$."
    ],
    "answer": "$f'(1)=100,\\ f'(0)=1$, so $f'(1)=100f'(0)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.2, Q5 (also Ushank slide 22, common doubts)",
    "tags": [
      "Proving",
      "Power rule",
      "Term-by-term"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-023",
    "chapter": "Limits and Derivatives",
    "topic": "Quotient rule",
    "level": "Medium",
    "prompt": "Find the derivative of $\\frac{x^n-a^n}{x-a}$ with respect to $x$, where $a$ is a constant and $n$ is a positive integer. State where it is valid.",
    "steps": [
      "Quotient rule with $u=x^n-a^n$, $v=x-a$; valid for $x\\ne a$. Here $a^n$ is a constant, so $u'=nx^{n-1}$ and $v'=1$.",
      "$\\frac{d}{dx}\\left(\\frac{x^n-a^n}{x-a}\\right)=\\frac{(x-a)\\cdot nx^{n-1}-(x^n-a^n)\\cdot1}{(x-a)^2}$.",
      "That is $\\frac{nx^n-nax^{n-1}-x^n+a^n}{(x-a)^2}=\\frac{(n-1)x^n-nax^{n-1}+a^n}{(x-a)^2}$, for $x\\ne a$."
    ],
    "answer": "$\\frac{(n-1)x^n-nax^{n-1}+a^n}{(x-a)^2}\\ (x\\ne a)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 12.2, Q8 (also Ushank slide 23, common doubts)",
    "tags": [
      "Quotient rule",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-024",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Medium",
    "prompt": "Find the derivative of $\\sin(x+1)$ from first principle.",
    "steps": [
      "Let $f(x)=\\sin(x+1)$. $f'(x)=\\lim_{h\\to0}\\frac{\\sin(x+1+h)-\\sin(x+1)}{h}$.",
      "Use $\\sin C-\\sin D=2\\cos\\frac{C+D}{2}\\sin\\frac{C-D}{2}$: numerator $=2\\cos\\left(x+1+\\frac{h}{2}\\right)\\sin\\frac{h}{2}$.",
      "$f'(x)=\\lim_{h\\to0}\\cos\\left(x+1+\\frac{h}{2}\\right)\\cdot\\frac{\\sin(h/2)}{h/2}=\\cos(x+1)\\cdot1$."
    ],
    "answer": "$\\cos(x+1)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise, Q1(iii)",
    "tags": [
      "First principle",
      "Standard trig limits"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-025",
    "chapter": "Limits and Derivatives",
    "topic": "Quotient rule",
    "level": "Medium",
    "prompt": "Differentiate $y=\\frac{\\sec x-1}{\\sec x+1}$ with respect to $x$ and simplify, stating where it is defined.",
    "steps": [
      "Defined where $\\cos x\\ne0$ and $\\sec x\\ne-1$. Quotient rule with $u=\\sec x-1$, $v=\\sec x+1$; $u'=v'=\\sec x\\tan x$.",
      "$\\frac{dy}{dx}=\\frac{(\\sec x+1)\\sec x\\tan x-(\\sec x-1)\\sec x\\tan x}{(\\sec x+1)^2}=\\frac{2\\sec x\\tan x}{(\\sec x+1)^2}$.",
      "Simplify with $\\sec x=1/\\cos x$: $\\frac{dy}{dx}=\\frac{2\\sin x}{(1+\\cos x)^2}$, valid wherever the original function is defined."
    ],
    "answer": "$\\frac{dy}{dx}=\\frac{2\\sec x\\tan x}{(\\sec x+1)^2}=\\frac{2\\sin x}{(1+\\cos x)^2}\\ (\\cos x\\ne0,\\ \\sec x\\ne-1)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise, Q18",
    "tags": [
      "Quotient rule",
      "Domain check",
      "Simplification"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-026",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of rational functions",
    "level": "Hard",
    "prompt": "Evaluate $\\lim_{x\\to2}\\left(\\frac{1}{x-2}-\\frac{2(2x-3)}{x^3-3x^2+2x}\\right)$.",
    "steps": [
      "Each term alone blows up at $x=2$, so combine first. Denominator factorises: $x^3-3x^2+2x=x(x-1)(x-2)$.",
      "Common denominator $x(x-1)(x-2)$: expression $=\\frac{x(x-1)-2(2x-3)}{x(x-1)(x-2)}=\\frac{x^2-5x+6}{x(x-1)(x-2)}$.",
      "Numerator $=(x-2)(x-3)$; cancel $(x-2)$ for $x\\ne2$: $=\\frac{x-3}{x(x-1)}$.",
      "Substitute $x=2$: $\\frac{-1}{2\\cdot1}=-\\frac{1}{2}$."
    ],
    "answer": "$-\\frac{1}{2}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.2 Solved Examples, Example 1 (Short Answer Type)",
    "tags": [
      "Factorisation",
      "Combining fractions",
      "0/0 form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-027",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Hard",
    "prompt": "Evaluate $\\lim_{x\\to0}\\frac{\\tan x-\\sin x}{x^3}$.",
    "steps": [
      "Write $\\tan x-\\sin x=\\frac{\\sin x}{\\cos x}-\\sin x=\\sin x\\cdot\\frac{1-\\cos x}{\\cos x}$.",
      "Expression $=\\frac{\\sin x}{x}\\cdot\\frac{1-\\cos x}{x^2}\\cdot\\frac{1}{\\cos x}$.",
      "Use $1-\\cos x=2\\sin^2\\frac{x}{2}$: $\\frac{1-\\cos x}{x^2}=\\frac{1}{2}\\left(\\frac{\\sin(x/2)}{x/2}\\right)^2\\to\\frac{1}{2}$.",
      "With $\\frac{\\sin x}{x}\\to1$ and $\\cos x\\to1$, the limit is $1\\cdot\\frac{1}{2}\\cdot1=\\frac{1}{2}$."
    ],
    "answer": "$\\frac{1}{2}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.2 Solved Examples, Example 15 (Long Answer Type)",
    "tags": [
      "Standard trig limits",
      "Half-angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-028",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Hard",
    "prompt": "Evaluate $\\lim_{x\\to0}\\frac{\\cos ax-\\cos bx}{\\cos cx-1}$, where $c\\ne0$.",
    "steps": [
      "Use $\\cos C-\\cos D=-2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$: numerator $=-2\\sin\\frac{(a+b)x}{2}\\sin\\frac{(a-b)x}{2}$.",
      "Denominator: $\\cos cx-1=-2\\sin^2\\frac{cx}{2}$. The $-2$ cancels: expression $=\\frac{\\sin\\frac{(a+b)x}{2}\\sin\\frac{(a-b)x}{2}}{\\sin^2\\frac{cx}{2}}$.",
      "Divide top and bottom to create standard limits: $=\\frac{(a+b)(a-b)}{c^2}\\cdot\\frac{\\sin\\frac{(a+b)x}{2}}{\\frac{(a+b)x}{2}}\\cdot\\frac{\\sin\\frac{(a-b)x}{2}}{\\frac{(a-b)x}{2}}\\Big/\\left(\\frac{\\sin\\frac{cx}{2}}{\\frac{cx}{2}}\\right)^2$ (if $a=\\pm b$ the numerator is identically $0$ and the formula still gives $0$).",
      "Each standard-limit factor tends to $1$, so the limit is $\\frac{a^2-b^2}{c^2}$."
    ],
    "answer": "$\\frac{a^2-b^2}{c^2}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.2 Solved Examples, Example 17 (Long Answer Type)",
    "tags": [
      "Standard trig limits",
      "Trig identity",
      "Parameter condition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-029",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Hard",
    "prompt": "Find the derivative of $f(x)=\\sqrt{\\sin x}$ from first principle, stating where it exists.",
    "steps": [
      "Needs $\\sin x>0$ for the derivative (at $\\sin x=0$ the difference quotient is unbounded). $f'(x)=\\lim_{h\\to0}\\frac{\\sqrt{\\sin(x+h)}-\\sqrt{\\sin x}}{h}$.",
      "Rationalise: multiply top and bottom by $\\sqrt{\\sin(x+h)}+\\sqrt{\\sin x}$: $f'(x)=\\lim_{h\\to0}\\frac{\\sin(x+h)-\\sin x}{h\\left(\\sqrt{\\sin(x+h)}+\\sqrt{\\sin x}\\right)}$.",
      "Numerator $=2\\cos\\left(x+\\frac{h}{2}\\right)\\sin\\frac{h}{2}$, so $\\frac{\\sin(x+h)-\\sin x}{h}=\\cos\\left(x+\\frac{h}{2}\\right)\\cdot\\frac{\\sin(h/2)}{h/2}\\to\\cos x$.",
      "Denominator factor tends to $2\\sqrt{\\sin x}$. Hence $f'(x)=\\frac{\\cos x}{2\\sqrt{\\sin x}}$, for $\\sin x>0$."
    ],
    "answer": "$f'(x)=\\frac{\\cos x}{2\\sqrt{\\sin x}}\\ (\\sin x>0)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.2 Solved Examples, Example 20 (Long Answer Type)",
    "tags": [
      "First principle",
      "Rationalisation",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-030",
    "chapter": "Limits and Derivatives",
    "topic": "Standard algebraic limit",
    "level": "Medium",
    "prompt": "Evaluate $\\lim_{x\\to-3}\\frac{x^5+243}{x^3+27}$.",
    "steps": [
      "Write $243=3^5$ and $27=3^3$, and note $x\\to-3$: numerator $=x^5-(-3)^5$, denominator $=x^3-(-3)^3$.",
      "Divide top and bottom by $(x-(-3))=(x+3)$: expression $=\\frac{(x^5-(-3)^5)/(x+3)}{(x^3-(-3)^3)/(x+3)}$.",
      "Standard limit $\\lim_{x\\to a}\\frac{x^n-a^n}{x-a}=na^{n-1}$ with $a=-3$: top $\\to5(-3)^4=405$, bottom $\\to3(-3)^2=27$.",
      "Limit $=\\frac{405}{27}=15$."
    ],
    "answer": "$15$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.3 Exercise, Short Answer Type Q12",
    "tags": [
      "Standard algebraic limit",
      "Negative approach point"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-031",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Medium",
    "prompt": "Evaluate $\\lim_{x\\to\\pi/6}\\frac{\\sqrt{3}\\sin x-\\cos x}{x-\\pi/6}$.",
    "steps": [
      "At $x=\\pi/6$: $\\sqrt{3}\\sin\\frac{\\pi}{6}-\\cos\\frac{\\pi}{6}=\\sqrt{3}\\cdot\\frac{1}{2}-\\frac{\\sqrt{3}}{2}=0$, so it is a $\\frac{0}{0}$ form. Put $x=\\frac{\\pi}{6}+h$, $h\\to0$.",
      "Numerator: $\\sqrt{3}\\sin\\left(\\frac{\\pi}{6}+h\\right)-\\cos\\left(\\frac{\\pi}{6}+h\\right)=\\sqrt{3}\\left(\\frac{1}{2}\\cos h+\\frac{\\sqrt{3}}{2}\\sin h\\right)-\\left(\\frac{\\sqrt{3}}{2}\\cos h-\\frac{1}{2}\\sin h\\right)=2\\sin h$.",
      "Expression $=\\frac{2\\sin h}{h}\\to2\\cdot1=2$."
    ],
    "answer": "$2$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.3 Exercise, Short Answer Type Q22",
    "tags": [
      "Substitution",
      "Standard trig limits"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-032",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Hard",
    "prompt": "Evaluate $\\lim_{x\\to a}\\frac{\\sin x-\\sin a}{\\sqrt{x}-\\sqrt{a}}$, where $a>0$.",
    "steps": [
      "Multiply numerator and denominator by $\\sqrt{x}+\\sqrt{a}$: denominator becomes $x-a$. Expression $=\\frac{(\\sin x-\\sin a)(\\sqrt{x}+\\sqrt{a})}{x-a}$.",
      "Use $\\sin x-\\sin a=2\\cos\\frac{x+a}{2}\\sin\\frac{x-a}{2}$: $\\frac{\\sin x-\\sin a}{x-a}=\\cos\\frac{x+a}{2}\\cdot\\frac{\\sin\\frac{x-a}{2}}{\\frac{x-a}{2}}\\to\\cos a\\cdot1$.",
      "And $\\sqrt{x}+\\sqrt{a}\\to2\\sqrt{a}$. So the limit is $2\\sqrt{a}\\cos a$."
    ],
    "answer": "$2\\sqrt{a}\\cos a\\ (a>0)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.3 Exercise, Short Answer Type Q24",
    "tags": [
      "Rationalisation",
      "Standard trig limits",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-033",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Hard",
    "prompt": "Differentiate $\\cos(x^2+1)$ with respect to $x$ using first principle.",
    "steps": [
      "Let $f(x)=\\cos(x^2+1)$. $f'(x)=\\lim_{h\\to0}\\frac{\\cos((x+h)^2+1)-\\cos(x^2+1)}{h}$.",
      "Use $\\cos C-\\cos D=-2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$ with $C=(x+h)^2+1$, $D=x^2+1$: $\\frac{C+D}{2}=x^2+xh+\\frac{h^2}{2}+1$ and $\\frac{C-D}{2}=xh+\\frac{h^2}{2}=\\frac{h(2x+h)}{2}$.",
      "$f'(x)=\\lim_{h\\to0}\\left[-\\sin\\left(x^2+xh+\\frac{h^2}{2}+1\\right)\\cdot\\frac{\\sin\\frac{h(2x+h)}{2}}{\\frac{h(2x+h)}{2}}\\cdot(2x+h)\\right]$.",
      "As $h\\to0$ the sine-ratio tends to $1$, giving $f'(x)=-2x\\sin(x^2+1)$."
    ],
    "answer": "$-2x\\sin(x^2+1)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.3 Exercise, Long Answer Type Q43",
    "tags": [
      "First principle",
      "Chain form",
      "Standard trig limits"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-034",
    "chapter": "Limits and Derivatives",
    "topic": "Derivative as a limit",
    "level": "Hard",
    "prompt": "Evaluate $\\lim_{y\\to0}\\frac{(x+y)\\sec(x+y)-x\\sec x}{y}$, where $\\cos x\\ne0$.",
    "steps": [
      "Recognise the form: with $f(t)=t\\sec t$, the expression is $\\frac{f(x+y)-f(x)}{y}$, which is exactly the first-principle definition of $f'(x)$ with $y$ in place of $h$.",
      "So the limit equals $f'(x)$. Differentiate by the product rule: $f'(t)=t\\cdot\\sec t\\tan t+\\sec t\\cdot1$.",
      "At $t=x$: limit $=x\\sec x\\tan x+\\sec x=\\sec x\\,(x\\tan x+1)$."
    ],
    "answer": "$\\sec x\\,(x\\tan x+1)\\ (\\cos x\\ne0)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.3 Exercise, Long Answer Type Q47",
    "tags": [
      "Derivative recognition",
      "Product rule",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-035",
    "chapter": "Limits and Derivatives",
    "topic": "One-sided limits",
    "level": "Medium",
    "prompt": "Show that $\\lim_{x\\to4}\\frac{|x-4|}{x-4}$ does not exist.",
    "steps": [
      "For $x>4$, $|x-4|=x-4$, so the expression equals $1$; right-hand limit $=1$.",
      "For $x\u003c4$, $|x-4|=-(x-4)$, so the expression equals $-1$; left-hand limit $=-1$.",
      "The one-sided limits differ, so the two-sided limit does not exist."
    ],
    "answer": "Does not exist (LHL $=-1$, RHL $=1$)",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.3 Exercise, Long Answer Type Q51",
    "tags": [
      "One-sided limits",
      "Modulus",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-036",
    "chapter": "Limits and Derivatives",
    "topic": "Limits of trigonometric functions",
    "level": "Medium",
    "prompt": "Let $f(x)=\\frac{k\\cos x}{\\pi-2x}$ for $x\\ne\\pi/2$ and $f(\\pi/2)=3$. If $\\lim_{x\\to\\pi/2}f(x)=f(\\pi/2)$, find $k$.",
    "steps": [
      "Put $x=\\frac{\\pi}{2}-h$, $h\\to0$. Then $\\cos x=\\cos\\left(\\frac{\\pi}{2}-h\\right)=\\sin h$ and $\\pi-2x=2h$.",
      "$\\lim_{x\\to\\pi/2}f(x)=\\lim_{h\\to0}\\frac{k\\sin h}{2h}=\\frac{k}{2}\\cdot1=\\frac{k}{2}$.",
      "Set equal to $f(\\pi/2)=3$: $\\frac{k}{2}=3$, so $k=6$."
    ],
    "answer": "$k=6$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.3 Exercise, Long Answer Type Q52",
    "tags": [
      "Substitution",
      "Standard trig limits",
      "Parameter condition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-037",
    "chapter": "Limits and Derivatives",
    "topic": "Derivatives of polynomials",
    "level": "Medium",
    "prompt": "If $f(x)=1-x+x^2-x^3+\\cdots-x^{99}+x^{100}$, find $f'(1)$.",
    "steps": [
      "Differentiate term by term: $f'(x)=-1+2x-3x^2+4x^3-\\cdots-99x^{98}+100x^{99}$.",
      "At $x=1$: $f'(1)=-1+2-3+4-\\cdots-99+100$.",
      "Pair consecutive terms: $(-1+2)+(-3+4)+\\cdots+(-99+100)=1+1+\\cdots+1$ with $50$ pairs $=50$."
    ],
    "answer": "$50$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "13.3 Exercise, Objective Type Q76 (asked as evaluate, not MCQ)",
    "tags": [
      "Power rule",
      "Pairing terms"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-038",
    "chapter": "Limits and Derivatives",
    "topic": "Chain rule",
    "level": "Medium",
    "prompt": "Differentiate $y=\\left(4x^3-\\frac{2}{3}x^2-14x+5\\right)^9$ with respect to $x$.",
    "steps": [
      "$\\frac{dy}{dx}=9\\left(4x^3-\\frac{2}{3}x^2-14x+5\\right)^8\\left[4(3x^2)-\\frac{2}{3}(2x)-14\\right]$."
    ],
    "answer": "$\\frac{dy}{dx}=9\\left(4x^3-\\frac{2}{3}x^2-14x+5\\right)^8\\left(12x^2-\\frac{4}{3}x-14\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.8, direct-formula example (numbered 10 again on board; board slip $-5$ for $+5$ in derivative lines corrected)",
    "tags": [
      "Chain rule",
      "Power rule"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-039",
    "chapter": "Limits and Derivatives",
    "topic": "Trigonometric derivatives",
    "level": "Medium",
    "prompt": "Differentiate $y=3\\tan x-4\\cos^2x$ with respect to $x$. State where it is valid.",
    "steps": [
      "$\\frac{dy}{dx}=3\\sec^2x-4[2\\cos x(-\\sin x)]$||valid where $\\cos x\\ne0$."
    ],
    "answer": "$\\frac{dy}{dx}=3\\sec^2x+8\\sin x\\cos x\\ (\\cos x\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.9, direct-formula example 12",
    "tags": [
      "Chain rule",
      "Trigonometric derivative"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-040",
    "chapter": "Limits and Derivatives",
    "topic": "Expand then differentiate",
    "level": "Medium",
    "prompt": "Differentiate $y=x^{3/2}[2x^2-6x+5]$ with respect to $x$. State where the derivative exists.",
    "steps": [
      "Expand first: $y=2x^{7/2}-6x^{5/2}+5x^{3/2}$.||$\\frac{dy}{dx}=2\\left[\\frac{7}{2}x^{5/2}\\right]-6\\left[\\frac{5}{2}x^{3/2}\\right]+5\\left[\\frac{3}{2}x^{1/2}\\right]$, for $x>0$."
    ],
    "answer": "$\\frac{dy}{dx}=7x^{5/2}-15x^{3/2}+\\frac{15}{2}x^{1/2}\\ (x>0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.12, direct-formula example 20",
    "tags": [
      "Expand first",
      "Fractional power"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-041",
    "chapter": "Limits and Derivatives",
    "topic": "Product rule",
    "level": "Medium",
    "prompt": "Differentiate $y=\\sqrt{x}\\operatorname{cosec}x$ with respect to $x$. State where the derivative exists.",
    "steps": [
      "Product rule: $\\frac{dy}{dx}=\\sqrt{x}(-\\operatorname{cosec}x\\cot x)+\\operatorname{cosec}x\\cdot\\frac{1}{2\\sqrt{x}}$||exists for $x>0$ with $\\sin x\\ne0$."
    ],
    "answer": "$\\frac{dy}{dx}=-\\sqrt{x}\\operatorname{cosec}x\\cot x+\\frac{\\operatorname{cosec}x}{2\\sqrt{x}}\\ (x>0,\\ \\sin x\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.14, direct-formula example 25",
    "tags": [
      "Product rule",
      "Root rule"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-042",
    "chapter": "Limits and Derivatives",
    "topic": "Product and chain rule",
    "level": "Medium",
    "prompt": "Differentiate $y=(ax+b)^m(cx+d)^n$ with respect to $x$, where $a,b,c,d$ are constants and $m,n$ are integers. Give the answer in factorised form where defined.",
    "steps": [
      "Product rule: $\\frac{dy}{dx}=(ax+b)^m[n(cx+d)^{n-1}(c)]+(cx+d)^n[m(ax+b)^{m-1}(a)]$.",
      "Factorise common powers: $\\frac{dy}{dx}=(ax+b)^{m-1}(cx+d)^{n-1}[cn(ax+b)+am(cx+d)]$||where the original is defined (if $m\\le0$, $ax+b\\ne0$; if $n\\le0$, $cx+d\\ne0$)."
    ],
    "answer": "$\\frac{dy}{dx}=(ax+b)^{m-1}(cx+d)^{n-1}[cn(ax+b)+am(cx+d)]$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.15, direct-formula example below example 26 (number and left edge hidden by teacher; function recovered from visible working)",
    "tags": [
      "Product rule",
      "Chain rule",
      "Factorise"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-043",
    "chapter": "Limits and Derivatives",
    "topic": "Quotient rule",
    "level": "Medium",
    "prompt": "Differentiate $y=\\frac{3x-5}{6x^2-2}$ with respect to $x$. and simplify. State where it is valid.",
    "steps": [
      "$\\frac{dy}{dx}=\\frac{(6x^2-2)\\frac{d}{dx}(3x-5)-(3x-5)\\frac{d}{dx}(6x^2-2)}{(6x^2-2)^2}=\\frac{(6x^2-2)(3)-(3x-5)(12x)}{(6x^2-2)^2}$",
      "Numerator $=18x^2-6-36x^2+60x=-18x^2+60x-6$||valid for $x\\ne\\pm\\frac{1}{\\sqrt{3}}$."
    ],
    "answer": "$\\frac{dy}{dx}=\\frac{-18x^2+60x-6}{(6x^2-2)^2}\\ \\left(x\\ne\\pm\\frac{1}{\\sqrt{3}}\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.17, direct-formula example 30",
    "tags": [
      "Quotient rule"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-044",
    "chapter": "Limits and Derivatives",
    "topic": "Quotient rule",
    "level": "Medium",
    "prompt": "Differentiate $y=\\frac{px^2+qx+r}{ax+b}$ with respect to $x$, where $a,b,p,q,r$ are constants, and simplify. State where it is valid.",
    "steps": [
      "Quotient rule: $\\frac{dy}{dx}=\\frac{(ax+b)[p(2x)+q(1)+0]-(px^2+qx+r)(a)}{(ax+b)^2}$.",
      "Expand numerator: $(ax+b)(2px+q)-a(px^2+qx+r)=apx^2+2bpx+bq-ar$||valid where $ax+b\\ne0$."
    ],
    "answer": "$\\frac{dy}{dx}=\\frac{apx^2+2bpx+bq-ar}{(ax+b)^2}\\ (ax+b\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.20, direct-formula example 33",
    "tags": [
      "Quotient rule",
      "Parameters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-045",
    "chapter": "Limits and Derivatives",
    "topic": "Quotient rule",
    "level": "Medium",
    "prompt": "Differentiate $y=\\frac{ax+b}{cx+d}$ with respect to $x$, where $a,b,c,d$ are constants, and simplify. State where it is valid.",
    "steps": [
      "Quotient rule: $\\frac{dy}{dx}=\\frac{(cx+d)(a)-(ax+b)(c)}{(cx+d)^2}$||numerator $=acx+ad-acx-bc=ad-bc$, valid where $cx+d\\ne0$."
    ],
    "answer": "$\\frac{dy}{dx}=\\frac{ad-bc}{(cx+d)^2}\\ (cx+d\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.21, direct-formula example 34",
    "tags": [
      "Quotient rule",
      "Parameters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-046",
    "chapter": "Limits and Derivatives",
    "topic": "Derivatives of polynomials",
    "level": "Medium",
    "prompt": "Find $f'(x)$ for $f(x)=x^n+ax^{n-1}+a^2x^{n-2}+a^3x^{n-3}+\\cdots+a^{n-1}x+a^n$, where $a$ is a constant and $n$ is a positive integer.",
    "steps": [
      "Differentiate term by term, treating $a$ as constant: $f'(x)=nx^{n-1}+a(n-1)x^{n-2}+a^2(n-2)x^{n-3}+a^3(n-3)x^{n-4}+\\cdots+a^{n-1}+0$."
    ],
    "answer": "$f'(x)=nx^{n-1}+a(n-1)x^{n-2}+a^2(n-2)x^{n-3}+\\cdots+a^{n-1}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.23, common doubts Q6; NCERT Exercise 12.2, Q6",
    "tags": [
      "Polynomial",
      "Parameters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-047",
    "chapter": "Limits and Derivatives",
    "topic": "Quotient rule",
    "level": "Medium",
    "prompt": "Differentiate $y=\\frac{\\sin(x+a)}{\\cos x}$ with respect to $x$, where $a$ is a constant, and simplify. State where it is valid.",
    "steps": [
      "Quotient rule: $\\frac{dy}{dx}=\\frac{\\cos x\\cos(x+a)-\\sin(x+a)(-\\sin x)}{\\cos^2x}=\\frac{\\cos x\\cos(x+a)+\\sin(x+a)\\sin x}{\\cos^2x}$.",
      "Numerator is $\\cos((x+a)-x)=\\cos a$||valid where $\\cos x\\ne0$."
    ],
    "answer": "$\\frac{dy}{dx}=\\frac{\\cos a}{\\cos^2x}\\ (\\cos x\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.24, common doubts (boxed, unnumbered)",
    "tags": [
      "Quotient rule",
      "Trig identity"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-048",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Medium",
    "prompt": "Find the derivative of $f(x)=\\frac{1}{x}$ from first principle, stating where it is defined.",
    "steps": [
      "$f'(x)=\\lim_{h\\to0}\\frac{\\frac{1}{x+h}-\\frac{1}{x}}{h}=\\lim_{h\\to0}\\frac{\\frac{x-(x+h)}{x(x+h)}}{h}$",
      "$=\\lim_{h\\to0}\\frac{-h}{hx(x+h)}=\\lim_{h\\to0}\\frac{-1}{x(x+h)}$||for $x\\ne0$."
    ],
    "answer": "$f'(x)=-\\frac{1}{x^2}\\ (x\\ne0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.28, first principle example 6",
    "tags": [
      "First principle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-limits-and-derivatives-049",
    "chapter": "Limits and Derivatives",
    "topic": "First principle",
    "level": "Medium",
    "prompt": "Find the derivative of $f(x)=\\sin x$ from first principle.",
    "steps": [
      "$f'(x)=\\lim_{h\\to0}\\frac{\\sin(x+h)-\\sin x}{h}$||use $\\sin C-\\sin D=2\\cos\\frac{C+D}{2}\\sin\\frac{C-D}{2}$.",
      "Numerator $=2\\cos\\frac{x+h+x}{2}\\sin\\frac{x+h-x}{2}=2\\cos\\frac{2x+h}{2}\\sin\\frac{h}{2}$||so $f'(x)=\\lim_{h\\to0}\\cos\\frac{2x+h}{2}\\cdot\\frac{\\sin(h/2)}{h/2}$.",
      "$\\frac{\\sin(h/2)}{h/2}\\to1$ and $\\cos\\frac{2x+h}{2}\\to\\cos x$."
    ],
    "answer": "$f'(x)=\\cos x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.30, first principle example 9",
    "tags": [
      "First principle",
      "Standard trig limits"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-001",
    "chapter": "Linear Inequalities",
    "topic": "Rational inequalities",
    "level": "Hard",
    "prompt": "Solve for real $x$: $\\dfrac{x-2}{x+5}>2$.",
    "steps": [
      "Domain first: $x\\ne -5$, since the denominator cannot be zero. Do not cross-multiply — the sign of $x+5$ is unknown.",
      "Bring everything to one side (Ushank Sir's method): $\\dfrac{x-2}{x+5}-2>0 \\Rightarrow \\dfrac{x-2-2x-10}{x+5}>0 \\Rightarrow \\dfrac{-x-12}{x+5}>0$.",
      "Write $-x-12=-(x+12)$ and divide by $-1$, reversing the sign: $\\dfrac{x+12}{x+5}\u003c0$.",
      "A fraction is negative when numerator and denominator have opposite signs. Case 1: $x+12\u003c0$ and $x+5>0$, i.e. $x\u003c-12$ and $x>-5$ — impossible.||Case 2: $x+12>0$ and $x+5\u003c0$, i.e. $x>-12$ and $x\u003c-5$.",
      "Intersecting case 2 gives $-12\u003cx\u003c-5$. Both ends are open: at $x=-12$ the value is $0$, not $>0$; at $x=-5$ it is undefined."
    ],
    "answer": "$x\\in(-12,-5)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "05-Linear-Inequalities.pdf, pp.15-16 (rational inequality, last section)",
    "tags": [
      "Domain check",
      "Opposite-sign cases",
      "No cross-multiplication"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-002",
    "chapter": "Linear Inequalities",
    "topic": "System of rational inequalities",
    "level": "Hard",
    "prompt": "Solve the system for real $x$: $\\dfrac{x}{2x+1}\\ge\\dfrac14$ and $\\dfrac{6x}{4x-1}\u003c\\dfrac12$.",
    "steps": [
      "Domain: $x\\ne-\\dfrac12$ and $x\\ne\\dfrac14$. Solve each inequality separately, then intersect.",
      "First: $\\dfrac{x}{2x+1}-\\dfrac14\\ge0 \\Rightarrow \\dfrac{4x-(2x+1)}{4(2x+1)}\\ge0 \\Rightarrow \\dfrac{2x-1}{8x+4}\\ge0$. Same-sign cases give $x\\ge\\dfrac12$, or $x\u003c-\\dfrac12$ (strict, since $x=-\\dfrac12$ is outside the domain).",
      "Second: $\\dfrac{6x}{4x-1}-\\dfrac12\u003c0 \\Rightarrow \\dfrac{12x-(4x-1)}{2(4x-1)}\u003c0 \\Rightarrow \\dfrac{8x+1}{8x-2}\u003c0$. Opposite-sign cases give $-\\dfrac18\u003cx\u003c\\dfrac14$.",
      "On the number line, $\\left(-\\infty,-\\dfrac12\\right)\\cup\\left[\\dfrac12,\\infty\\right)$ and $\\left(-\\dfrac18,\\dfrac14\\right)$ have no common point."
    ],
    "answer": "No solution (empty set)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "05-Linear-Inequalities.pdf, p.17 (system of rational inequalities)",
    "tags": [
      "Domain check",
      "Intersection",
      "Empty set"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-003",
    "chapter": "Linear Inequalities",
    "topic": "Modulus inequalities",
    "level": "Medium",
    "prompt": "Solve for real $x$: $1\\le|x-2|\\le3$.",
    "steps": [
      "Both conditions must hold together: $|x-2|\\ge1$ and $|x-2|\\le3$.",
      "$|x-2|\\ge1$ gives $x-2\\le-1$ or $x-2\\ge1$, i.e. $x\\le1$ or $x\\ge3$: $x\\in(-\\infty,1]\\cup[3,\\infty)$.",
      "$|x-2|\\le3$ gives $-3\\le x-2\\le3$. Adding $2$ to all parts: $-1\\le x\\le5$.",
      "Intersect $(-\\infty,1]\\cup[3,\\infty)$ with $[-1,5]$ on the number line."
    ],
    "answer": "$x\\in[-1,1]\\cup[3,5]$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "05-Linear-Inequalities.pdf, p.19 (double modulus inequality)",
    "tags": [
      "Modulus cases",
      "Intersection",
      "Double inequality"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-004",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "A man wants to cut three lengths from a single piece of board of length $91$ cm. The second length is to be $3$ cm longer than the shortest and the third length is to be twice as long as the shortest. What are the possible lengths of the shortest board if the third piece is to be at least $5$ cm longer than the second?",
    "steps": [
      "Let the shortest length be $x$ cm. Then the second is $(x+3)$ cm and the third is $2x$ cm.",
      "All three pieces come from the $91$ cm board: $x+(x+3)+2x\\le91 \\Rightarrow 4x\\le88 \\Rightarrow x\\le22$.",
      "The third piece is at least $5$ cm longer than the second: $2x\\ge(x+3)+5 \\Rightarrow x\\ge8$.",
      "Both conditions together give $8\\le x\\le22$, and every such length is positive and workable."
    ],
    "answer": "$x\\in[8,22]$ cm",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "05-Linear-Inequalities.pdf, p.25 (word problem; also NCERT Ex.5.1 Q26)",
    "tags": [
      "Two conditions",
      "Intersection",
      "Word problem"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-005",
    "chapter": "Linear Inequalities",
    "topic": "Mixture problems",
    "level": "Medium",
    "prompt": "A solution of $8\\%$ boric acid is to be diluted by adding a $2\\%$ boric acid solution to it. The resulting mixture is to be more than $4\\%$ but less than $6\\%$ boric acid. If we have $640$ litres of the $8\\%$ solution, how many litres of the $2\\%$ solution will have to be added?",
    "steps": [
      "Let $x$ litres of the $2\\%$ solution be added. Total mixture is $(640+x)$ litres and the boric acid in it is $\\dfrac{8}{100}(640)+\\dfrac{2}{100}x$ litres.",
      "More than $4\\%$ and less than $6\\%$ gives $\\dfrac{4}{100}(640+x)\u003c\\dfrac{8(640)+2x}{100}\u003c\\dfrac{6}{100}(640+x)$, i.e. $4(640+x)\u003c5120+2x\u003c6(640+x)$.",
      "Left part: $2560+4x\u003c5120+2x \\Rightarrow 2x\u003c2560 \\Rightarrow x\u003c1280$.",
      "Right part: $5120+2x\u003c3840+6x \\Rightarrow 1280\u003c4x \\Rightarrow x>320$. Both must hold, and the bounds are strict."
    ],
    "answer": "More than $320$ litres but less than $1280$ litres, i.e. $x\\in(320,1280)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "05-Linear-Inequalities.pdf, pp.28-29 (mixture; also NCERT Miscellaneous Q12)",
    "tags": [
      "Mixture",
      "Double inequality",
      "Word problem"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-006",
    "chapter": "Linear Inequalities",
    "topic": "Linear inequality in one variable",
    "level": "Medium",
    "prompt": "Solve for real $x$: $\\dfrac{x}{4}\u003c\\dfrac{5x-2}{3}-\\dfrac{7x-3}{5}$.",
    "steps": [
      "Combine the right side over the common denominator $15$: $\\dfrac{x}{4}\u003c\\dfrac{5(5x-2)-3(7x-3)}{15}=\\dfrac{4x-1}{15}$.",
      "Multiply both sides by $60$ (positive, so the sign stays): $15x\u003c4(4x-1)=16x-4$.",
      "Subtract $16x$ from both sides: $-x\u003c-4$. Divide by $-1$ and reverse the sign: $x>4$."
    ],
    "answer": "$x\\in(4,\\infty)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 5, Exercise 5.1, Q15 (also Ushank p.8)",
    "tags": [
      "LCM",
      "Sign reversal"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-007",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "Find all pairs of consecutive odd positive integers both of which are smaller than $10$ such that their sum is more than $11$.",
    "steps": [
      "Let the smaller odd integer be $x$; the next consecutive odd integer is $x+2$. Both are positive and smaller than $10$, so $x+2\u003c10$, i.e. $x\u003c8$.",
      "The sum is more than $11$: $x+(x+2)>11 \\Rightarrow 2x>9 \\Rightarrow x>4.5$.",
      "So $4.5\u003cx\u003c8$ with $x$ odd, giving $x=5$ or $x=7$."
    ],
    "answer": "$(5,7)$ and $(7,9)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 5, Exercise 5.1, Q23 (also Ushank p.22)",
    "tags": [
      "Integer domain",
      "Word problem",
      "Two conditions"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-008",
    "chapter": "Linear Inequalities",
    "topic": "Double inequalities",
    "level": "Medium",
    "prompt": "Solve for real $x$: $6\\le-3(2x-4)\u003c12$.",
    "steps": [
      "Expand the middle: $6\\le-6x+12\u003c12$.",
      "Subtract $12$ from all three parts: $-6\\le-6x\u003c0$.",
      "Divide all three parts by $-6$; both signs reverse: $1\\ge x>0$, i.e. $0\u003cx\\le1$. Check ends: $x=1$ gives $6\\le6$, allowed; $x=0$ gives $12\u003c12$, false."
    ],
    "answer": "$x\\in(0,1]$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 5, Miscellaneous Exercise, Q2 (also Ushank p.10)",
    "tags": [
      "Double inequality",
      "Sign reversal",
      "Endpoint check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-009",
    "chapter": "Linear Inequalities",
    "topic": "Double inequalities",
    "level": "Medium",
    "prompt": "Solve for real $x$: $-12\u003c4-\\dfrac{3x}{-5}\\le2$.",
    "steps": [
      "First simplify the sign: $-\\dfrac{3x}{-5}=+\\dfrac{3x}{5}$, so $-12\u003c4+\\dfrac{3x}{5}\\le2$.",
      "Subtract $4$ from all three parts: $-16\u003c\\dfrac{3x}{5}\\le-2$.",
      "Multiply all three parts by $\\dfrac53$ (positive, signs unchanged): $-\\dfrac{80}{3}\u003cx\\le-\\dfrac{10}{3}$."
    ],
    "answer": "$x\\in\\left(-\\dfrac{80}{3},-\\dfrac{10}{3}\\right]$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 5, Miscellaneous Exercise, Q5",
    "tags": [
      "Double inequality",
      "Negative denominator",
      "Endpoint check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-010",
    "chapter": "Linear Inequalities",
    "topic": "System of inequalities in one variable",
    "level": "Medium",
    "prompt": "Solve the system and represent the solution on the number line: $5(2x-7)-3(2x+3)\\le0$ and $2x+19\\le6x+47$.",
    "steps": [
      "First inequality: $10x-35-6x-9\\le0 \\Rightarrow 4x\\le44 \\Rightarrow x\\le11$.",
      "Second inequality: subtract $2x$ and $47$ from both sides: $-28\\le4x \\Rightarrow x\\ge-7$.",
      "Both must hold, so take the common part on the number line: filled circles at $-7$ and $11$ with the segment between them shaded."
    ],
    "answer": "$x\\in[-7,11]$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 5, Miscellaneous Exercise, Q10",
    "tags": [
      "Intersection",
      "Number line",
      "System"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-011",
    "chapter": "Linear Inequalities",
    "topic": "Rational inequalities",
    "level": "Medium",
    "prompt": "Solve for $x$: $\\dfrac{4}{x+1}\\le3\\le\\dfrac{6}{x+1}$, where $x>0$.",
    "steps": [
      "Since $x>0$, $x+1$ is positive, so we may multiply through by $x+1$ without reversing any sign.",
      "Left part: $4\\le3(x+1) \\Rightarrow 1\\le3x \\Rightarrow x\\ge\\dfrac13$.",
      "Right part: $3(x+1)\\le6 \\Rightarrow 3x\\le3 \\Rightarrow x\\le1$.",
      "Both parts must hold together, and the result already satisfies $x>0$."
    ],
    "answer": "$x\\in\\left[\\dfrac13,1\\right]$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 6, Short Answer Type, Q1",
    "tags": [
      "Domain check",
      "Double inequality",
      "Positive multiplier"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-012",
    "chapter": "Linear Inequalities",
    "topic": "Modulus and rational inequalities",
    "level": "Hard",
    "prompt": "Solve for real $x$: $\\dfrac{|x-2|-1}{|x-2|-2}\\le0$.",
    "steps": [
      "Put $t=|x-2|\\ge0$. The fraction $\\dfrac{t-1}{t-2}\\le0$ needs opposite signs, or numerator zero; $t=2$ is excluded as it makes the denominator zero.",
      "Sign cases on $t$: the fraction is $\\le0$ exactly when $1\\le t\u003c2$.",
      "So $1\\le|x-2|\u003c2$. If $x-2\\ge0$: $1\\le x-2\u003c2 \\Rightarrow 3\\le x\u003c4$. If $x-2\u003c0$: $-2\u003cx-2\\le-1 \\Rightarrow 0\u003cx\\le1$.",
      "Endpoints $x=0$ and $x=4$ give $|x-2|=2$, where the expression is undefined, so they stay excluded."
    ],
    "answer": "$x\\in(0,1]\\cup[3,4)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 6, Short Answer Type, Q2",
    "tags": [
      "Substitution",
      "Domain check",
      "Modulus cases",
      "Endpoint check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-013",
    "chapter": "Linear Inequalities",
    "topic": "Modulus and rational inequalities",
    "level": "Hard",
    "prompt": "Solve for real $x$: $\\dfrac{1}{|x|-3}\\le\\dfrac12$.",
    "steps": [
      "Domain: $|x|\\ne3$, i.e. $x\\ne\\pm3$. Do not cross-multiply — the sign of $|x|-3$ is unknown. Split by that sign.",
      "If $|x|-3\u003c0$, the left side is negative and hence $\\le\\dfrac12$ automatically. This gives $|x|\u003c3$, i.e. $-3\u003cx\u003c3$.",
      "If $|x|-3>0$, multiply both sides by $2(|x|-3)$, which is positive: $2\\le|x|-3 \\Rightarrow |x|\\ge5$, i.e. $x\\le-5$ or $x\\ge5$.",
      "Combine the cases. Note $x=\\pm5$ gives exactly $\\dfrac12$, so both are included."
    ],
    "answer": "$x\\in(-\\infty,-5]\\cup(-3,3)\\cup[5,\\infty)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 6, Short Answer Type, Q3",
    "tags": [
      "Domain check",
      "Sign cases",
      "Modulus cases",
      "Endpoint check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-014",
    "chapter": "Linear Inequalities",
    "topic": "Modulus inequalities",
    "level": "Medium",
    "prompt": "Solve for real $x$: $|x-1|\\le5$ and $|x|\\ge2$.",
    "steps": [
      "$|x-1|\\le5$ gives $-5\\le x-1\\le5$. Adding $1$ throughout: $-4\\le x\\le6$.",
      "$|x|\\ge2$ gives $x\\le-2$ or $x\\ge2$.",
      "Intersect $[-4,6]$ with $(-\\infty,-2]\\cup[2,\\infty)$ on the number line."
    ],
    "answer": "$x\\in[-4,-2]\\cup[2,6]$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 6, Short Answer Type, Q4",
    "tags": [
      "Modulus cases",
      "Intersection",
      "System"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-015",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "The water acidity in a pool is considered normal when the average pH reading of three daily measurements is between $8.2$ and $8.5$. If the first two pH readings are $8.48$ and $8.35$, find the range of pH value for the third reading that will result in the acidity level being normal.",
    "steps": [
      "Let the third reading be $x$. Normal acidity means $8.2\u003c\\dfrac{8.48+8.35+x}{3}\u003c8.5$, i.e. $8.2\u003c\\dfrac{16.83+x}{3}\u003c8.5$.",
      "Multiply all three parts by $3$: $24.6\u003c16.83+x\u003c25.5$.",
      "Subtract $16.83$ from all three parts: $7.77\u003cx\u003c8.67$."
    ],
    "answer": "$7.77\u003cx\u003c8.67$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 6, Short Answer Type, Q8",
    "tags": [
      "Average",
      "Double inequality",
      "Word problem"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-016",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "The longest side of a triangle is twice the shortest side and the third side is $2$ cm longer than the shortest side. If the perimeter of the triangle is more than $166$ cm, find the minimum length of the shortest side.",
    "steps": [
      "Let the shortest side be $x$ cm. The sides are $x$, $x+2$ and $2x$ cm, so the perimeter is $4x+2$ cm.",
      "Perimeter more than $166$ cm: $4x+2>166 \\Rightarrow 4x>164 \\Rightarrow x>41$.",
      "The inequality is strict: $x=41$ gives perimeter exactly $166$ cm, which is not allowed. So there is no attained minimum — the shortest side must exceed $41$ cm (smallest whole-centimetre value $42$ cm)."
    ],
    "answer": "Shortest side $>41$ cm (no attained minimum; $42$ cm if whole centimetres)",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 6, Short Answer Type, Q11",
    "tags": [
      "Strict inequality",
      "Word problem",
      "Endpoint check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-017",
    "chapter": "Linear Inequalities",
    "topic": "System of rational inequalities",
    "level": "Hard",
    "prompt": "Solve the system for real $x$: $\\dfrac{2x+1}{7x-1}>5$ and $\\dfrac{x+7}{x-8}>2$.",
    "steps": [
      "Domain: $x\\ne\\dfrac17$ and $x\\ne8$. Solve each separately by bringing everything to one side — never cross-multiply with an unknown-sign denominator.",
      "First: $\\dfrac{2x+1}{7x-1}-5>0 \\Rightarrow \\dfrac{6-33x}{7x-1}>0$. Opposite/same-sign cases give $\\dfrac17\u003cx\u003c\\dfrac{2}{11}$.",
      "Second: $\\dfrac{x+7}{x-8}-2>0 \\Rightarrow \\dfrac{23-x}{x-8}>0$, which gives $8\u003cx\u003c23$.",
      "The intervals $\\left(\\dfrac17,\\dfrac{2}{11}\\right)$ and $(8,23)$ do not overlap, so the system has no solution."
    ],
    "answer": "No solution (empty set)",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 6, Long Answer Type, Q13",
    "tags": [
      "Domain check",
      "Intersection",
      "Empty set",
      "No cross-multiplication"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-018",
    "chapter": "Linear Inequalities",
    "topic": "Mixture problems",
    "level": "Medium",
    "prompt": "A manufacturer has $600$ litres of a $12\\%$ solution of acid. How many litres of a $30\\%$ acid solution must be added to it so that the acid content in the resulting mixture will be more than $15\\%$ but less than $18\\%$?",
    "steps": [
      "Let $x$ litres of the $30\\%$ solution be added. The acid in the mixture is $\\dfrac{12}{100}(600)+\\dfrac{30}{100}x$ litres, in a total of $(600+x)$ litres.",
      "More than $15\\%$ but less than $18\\%$ gives $\\dfrac{15}{100}(600+x)\u003c\\dfrac{12(600)+30x}{100}\u003c\\dfrac{18}{100}(600+x)$, i.e. $15(600+x)\u003c7200+30x\u003c18(600+x)$.",
      "Left part: $9000+15x\u003c7200+30x\\Rightarrow1800\u003c15x\\Rightarrow x>120$.||Right part: $7200+30x\u003c10800+18x\\Rightarrow12x\u003c3600\\Rightarrow x\u003c300$. Both bounds are strict."
    ],
    "answer": "More than $120$ litres but less than $300$ litres, i.e. $x\\in(120,300)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.30",
    "tags": [
      "Mixture",
      "Double inequality",
      "Word problem"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-019",
    "chapter": "Linear Inequalities",
    "topic": "System of inequalities in one variable",
    "level": "Medium",
    "prompt": "Solve the inequalities and represent the solution graphically on the number line: $5x+1>-24$ and $5x-1\u003c24$.",
    "steps": [
      "First inequality: $5x>-25$, so $x>-5$.||Second inequality: $5x\u003c25$, so $x\u003c5$.",
      "Both must hold together, so take the common part: open circles at $-5$ and $5$ with the segment between them shaded."
    ],
    "answer": "$x\\in(-5,5)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.13",
    "tags": [
      "Intersection",
      "Number line",
      "System"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-020",
    "chapter": "Linear Inequalities",
    "topic": "Modulus inequalities",
    "level": "Medium",
    "prompt": "Solve for real $x$: $|3-4x|\\ge9$.",
    "steps": [
      "For $a>0$, $|u|\\ge a$ means $u\\le-a$ or $u\\ge a$. So $3-4x\\le-9$ or $3-4x\\ge9$.",
      "First case: $-4x\\le-12$; dividing by $-4$ reverses the sign, giving $x\\ge3$.||Second case: $-4x\\ge6$; dividing by $-4$ reverses the sign, giving $x\\le-\\dfrac32$.",
      "Combine the two cases; both endpoints give $|3-4x|=9$, so both are included."
    ],
    "answer": "$x\\in\\left(-\\infty,-\\dfrac32\\right]\\cup[3,\\infty)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.18",
    "tags": [
      "Modulus cases",
      "Sign reversal"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-021",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "Find all pairs of consecutive even positive integers, both of which are larger than $5$, such that their sum is less than $23$.",
    "steps": [
      "Let the smaller even integer be $x$; the next consecutive even integer is $x+2$. Both are larger than $5$, so $x>5$.",
      "The sum is less than $23$: $x+(x+2)\u003c23\\Rightarrow2x\u003c21\\Rightarrow x\u003c10.5$.",
      "So $5\u003cx\u003c10.5$ with $x$ even, giving $x=6$, $8$ or $10$."
    ],
    "answer": "$(6,8)$, $(8,10)$ and $(10,12)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.23",
    "tags": [
      "Integer domain",
      "Word problem",
      "Two conditions"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-022",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "The longest side of a triangle is $3$ times the shortest side and the third side is $2$ cm shorter than the longest side. If the perimeter of the triangle is at least $61$ cm, find the minimum length of the shortest side.",
    "steps": [
      "Let the shortest side be $x$ cm. Then the longest side is $3x$ cm and the third side is $(3x-2)$ cm.",
      "Perimeter at least $61$ cm: $x+3x+(3x-2)\\ge61\\Rightarrow7x\\ge63\\Rightarrow x\\ge9$.",
      "The bound is attained at $x=9$ cm, where the perimeter is exactly $61$ cm."
    ],
    "answer": "Minimum length $9$ cm",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.24",
    "tags": [
      "Word problem",
      "Endpoint check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-023",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "A solution is to be kept between $68^\\circ\\mathrm{F}$ and $77^\\circ\\mathrm{F}$. What is the range of temperature in degrees Celsius ($C$) if the Celsius/Fahrenheit ($F$) conversion formula is given by $F=\\dfrac95C+32$?",
    "steps": [
      "Between $68^\\circ\\mathrm{F}$ and $77^\\circ\\mathrm{F}$ means $68\u003cF\u003c77$, i.e. $68\u003c\\dfrac95C+32\u003c77$.",
      "Subtracting $32$ from all three parts: $36\u003c\\dfrac95C\u003c45$. Multiplying all three parts by $\\dfrac59$ (positive, signs unchanged): $20\u003cC\u003c25$."
    ],
    "answer": "$20^\\circ\\mathrm{C}\u003cC\u003c25^\\circ\\mathrm{C}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.26",
    "tags": [
      "Double inequality",
      "Word problem"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-024",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "The IQ of a person is given by the formula $\\mathrm{IQ}=\\dfrac{\\mathrm{MA}}{\\mathrm{CA}}\\times100$, where $\\mathrm{MA}$ is mental age and $\\mathrm{CA}$ is chronological age. If $80\\le\\mathrm{IQ}\\le140$ for a group of $12$-year-old children, find the range of their mental age.",
    "steps": [
      "Here $\\mathrm{CA}=12$, so $80\\le\\dfrac{\\mathrm{MA}}{12}\\times100\\le140$.",
      "Multiplying all three parts by $\\dfrac{12}{100}$ (positive, signs unchanged): $\\dfrac{80\\times12}{100}\\le\\mathrm{MA}\\le\\dfrac{140\\times12}{100}$, i.e. $9.6\\le\\mathrm{MA}\\le16.8$."
    ],
    "answer": "Mental age between $9.6$ years and $16.8$ years, i.e. $9.6\\le\\mathrm{MA}\\le16.8$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.27",
    "tags": [
      "Double inequality",
      "Word problem"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-linear-inequalities-025",
    "chapter": "Linear Inequalities",
    "topic": "Word problems",
    "level": "Medium",
    "prompt": "A company manufactures cassettes. Its cost and revenue functions are $C(x)=26000+30x$ and $R(x)=43x$, respectively, where $x$ is the number of cassettes produced and sold in a week. How many cassettes must be sold by the company to realise some profit?",
    "steps": [
      "Profit is $P(x)=R(x)-C(x)=43x-(26000+30x)=13x-26000$. Some profit means $P(x)>0$.",
      "So $13x-26000>0\\Rightarrow13x>26000\\Rightarrow x>2000$.",
      "Since $x$ counts cassettes it is a whole number, so at least $2001$ cassettes must be sold; $2000$ gives exactly zero profit."
    ],
    "answer": "$x>2000$, i.e. at least $2001$ cassettes",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.31",
    "tags": [
      "Profit",
      "Word problem",
      "Integer domain"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-001",
    "chapter": "Permutations and Combinations",
    "topic": "Block method with repeated letters",
    "level": "Hard",
    "prompt": "In how many ways can the letters of the word PERMUTATIONS be arranged if (i) the words start with P and end with S, (ii) the vowels are all together, (iii) there are always 4 letters between P and S?",
    "steps": [
      "PERMUTATIONS has $12$ letters, with T repeated twice; the vowels are E, U, A, I, O.||(i) Fix P first and S last. The middle $10$ letters contain T twice, so they can be arranged in $\\dfrac{10!}{2!}=1814400$ ways.",
      "(ii) Ushank Sir's block method: tie the $5$ vowels into one block. Then there are $7$ consonants (T twice) plus the block, i.e. $8$ objects with T repeated: $\\dfrac{8!}{2!}$ arrangements.||Inside the block the $5$ distinct vowels arrange in $5!$ ways. Hence $\\dfrac{8!}{2!}\\times5!=2419200$.",
      "(iii) P and S are $5$ places apart. The earlier of the two can be in position $1,2,3,4,5,6$ or $7$: $7$ choices, and P, S can occur in either order: $2$ ways.||The remaining $10$ letters (T twice) arrange in $\\dfrac{10!}{2!}$ ways. Hence $7\\times2\\times\\dfrac{10!}{2!}=14\\times1814400=25401600$."
    ],
    "answer": "(i) $1814400$  (ii) $2419200$  (iii) $25401600$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Ex. 6.3 Q11; Ushank slide p.44",
    "tags": [
      "Block method",
      "Repeated letters",
      "Fixed positions"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-002",
    "chapter": "Permutations and Combinations",
    "topic": "Complement with repeated letters",
    "level": "Hard",
    "prompt": "In how many of the distinct permutations of the letters in MISSISSIPPI are the four I's not all together?",
    "steps": [
      "MISSISSIPPI has $11$ letters: I four times, S four times, P twice, M once. Total distinct permutations $=\\dfrac{11!}{4!\\,4!\\,2!}=34650$.",
      "Count the opposite first, as on the slide: tie IIII into one block. Then there are $8$ objects (S four times, P twice), giving $\\dfrac{8!}{4!\\,2!}=840$ permutations with all four I's together.||Subtract: $34650-840=33810$. Here 'not come together' means not all four together."
    ],
    "answer": "$33810$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Ex. 6.3 Q10; Ushank slide p.43",
    "tags": [
      "Complement",
      "Block method",
      "Repeated letters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-003",
    "chapter": "Permutations and Combinations",
    "topic": "Block method",
    "level": "Hard",
    "prompt": "Using all the letters of the word DAUGHTER, each exactly once, how many words can be formed if (i) the word starts with a vowel, (ii) the vowels occur together, (iii) the consonants occur together, (iv) both the vowels and the consonants occur together?",
    "steps": [
      "DAUGHTER has $8$ distinct letters: vowels A, U, E and consonants D, G, H, T, R.||(i) Fill the first box with a vowel: $3$ choices. The remaining $7$ letters arrange in $7!$ ways. Hence $3\\times7!=15120$.",
      "(ii) Block the vowels: (AUE) with $5$ consonants gives $6$ objects, arranged in $6!$ ways; inside the block $3!$ ways. Hence $6!\\times3!=4320$.||(iii) Block the consonants: (DGHTR) with $3$ vowels gives $4$ objects, arranged in $4!$ ways; inside the block $5!$ ways. Hence $4!\\times5!=2880$.",
      "(iv) Two blocks, (AUE) and (DGHTR), arrange in $2!$ ways, with $3!$ inside the vowel block and $5!$ inside the consonant block. Hence $2!\\times3!\\times5!=1440$."
    ],
    "answer": "(i) $15120$  (ii) $4320$  (iii) $2880$  (iv) $1440$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.40",
    "tags": [
      "Block method",
      "Vowels and consonants"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-004",
    "chapter": "Permutations and Combinations",
    "topic": "Dictionary order with repeated letters",
    "level": "Hard",
    "prompt": "If the different permutations of all the letters of the word EXAMINATION are listed as in a dictionary, how many words are there in this list before the first word starting with E?",
    "steps": [
      "EXAMINATION has $11$ letters: A, I and N each twice. Before E, the only possible first letter present in the word is A (there is no B, C or D).",
      "Fix A first. The remaining $10$ letters still have I twice and N twice, so they arrange in $\\dfrac{10!}{2!\\,2!}=907200$ ways.||These are exactly the words before the first E-word."
    ],
    "answer": "$907200$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Miscellaneous Exercise Q4; Ushank slide p.49",
    "tags": [
      "Dictionary order",
      "Repeated letters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-005",
    "chapter": "Permutations and Combinations",
    "topic": "Block method with repeated letters",
    "level": "Medium",
    "prompt": "In how many ways can the letters of the word ASSASSINATION be arranged so that all the S's are together?",
    "steps": [
      "ASSASSINATION has $13$ letters: S four times, A three times, I twice and N twice.",
      "Tie all four S's into one block. The block plus the remaining $9$ letters makes $10$ objects to arrange.",
      "A, I and N are still repeated, so divide by their factorials. The identical S's inside the block give no extra factor.||$\\dfrac{10!}{3!\\,2!\\,2!}=151200$"
    ],
    "answer": "$151200$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Miscellaneous Exercise Q11; Ushank slide p.56",
    "tags": [
      "Block method",
      "Repeated letters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-006",
    "chapter": "Permutations and Combinations",
    "topic": "Casework in selections",
    "level": "Hard",
    "prompt": "A committee of 7 has to be formed from 9 boys and 4 girls. In how many ways can this be done when the committee consists of (i) exactly 3 girls, (ii) at least 3 girls, (iii) at most 3 girls?",
    "steps": [
      "Split by the number of girls, as on the slide, and multiply the two selections in each case.||(i) $3$ girls and $4$ boys: ${}^{4}C_{3}\\times{}^{9}C_{4}=4\\times126=504$.",
      "(ii) At least $3$ girls means $3$ or $4$ girls: ${}^{4}C_{3}\\times{}^{9}C_{4}+{}^{4}C_{4}\\times{}^{9}C_{3}=504+84=588$.",
      "(iii) At most $3$ girls means $0,1,2$ or $3$ girls: ${}^{4}C_{0}{}^{9}C_{7}+{}^{4}C_{1}{}^{9}C_{6}+{}^{4}C_{2}{}^{9}C_{5}+{}^{4}C_{3}{}^{9}C_{4}=36+336+756+504=1632$."
    ],
    "answer": "(i) $504$  (ii) $588$  (iii) $1632$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Miscellaneous Exercise Q3; Ushank slide p.48",
    "tags": [
      "Casework",
      "At least",
      "At most"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-007",
    "chapter": "Permutations and Combinations",
    "topic": "Casework in selections",
    "level": "Hard",
    "prompt": "In an examination, a question paper consists of 12 questions divided into two parts, Part I and Part II, containing 5 and 7 questions respectively. A student is required to attempt 8 questions in all, selecting at least 3 from each part. In how many ways can the student select the questions?",
    "steps": [
      "Let the student take $k$ from Part I and $8-k$ from Part II, with at least $3$ from each. The possible splits are $3+5$, $4+4$ and $5+3$.",
      "Case $3+5$: ${}^{5}C_{3}\\times{}^{7}C_{5}=10\\times21=210$.||Case $4+4$: ${}^{5}C_{4}\\times{}^{7}C_{4}=5\\times35=175$.||Case $5+3$: ${}^{5}C_{5}\\times{}^{7}C_{3}=1\\times35=35$.",
      "Add the disjoint cases: $210+175+35=420$."
    ],
    "answer": "$420$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Miscellaneous Exercise Q7; Ushank slide p.52",
    "tags": [
      "Casework",
      "At least"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-008",
    "chapter": "Permutations and Combinations",
    "topic": "Casework in selections",
    "level": "Medium",
    "prompt": "From a class of 25 students, 10 are to be chosen for an excursion party. There are 3 students who decide that either all of them will join or none of them will join. In how many ways can the excursion party be chosen?",
    "steps": [
      "Make the two cases shown on the slide.||Case 1: all $3$ join. Choose the remaining $7$ from the other $22$ students: ${}^{22}C_{7}=170544$.",
      "Case 2: none of the $3$ joins. Choose all $10$ from the other $22$ students: ${}^{22}C_{10}=646646$.||Total $=170544+646646=817190$."
    ],
    "answer": "$817190$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Miscellaneous Exercise Q10; Ushank slide p.55",
    "tags": [
      "Casework",
      "All or none"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-009",
    "chapter": "Permutations and Combinations",
    "topic": "Select then arrange",
    "level": "Medium",
    "prompt": "How many words, with or without meaning, each of 2 vowels and 3 consonants can be formed from the letters of the word DAUGHTER?",
    "steps": [
      "DAUGHTER has $3$ vowels and $5$ consonants. First select, then arrange — the 'Mix (P and C)' method.||Select $2$ vowels in ${}^{3}C_{2}=3$ ways and $3$ consonants in ${}^{5}C_{3}=10$ ways.",
      "Each selection of $5$ distinct letters can be arranged in $5!=120$ ways.||Total $=3\\times10\\times120=3600$."
    ],
    "answer": "$3600$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Miscellaneous Exercise Q1; Ushank slide p.46",
    "tags": [
      "Select then arrange"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-010",
    "chapter": "Permutations and Combinations",
    "topic": "Gap method",
    "level": "Hard",
    "prompt": "All the letters of the word EAMCOT are arranged in different possible ways. Find the number of such arrangements in which no two vowels are adjacent to each other.",
    "steps": [
      "EAMCOT has $3$ vowels (E, A, O) and $3$ consonants (M, C, T). Arrange the consonants first: $3!=6$ ways. This creates $4$ gaps: $\\times\\,C\\,\\times\\,C\\,\\times\\,C\\,\\times$.",
      "Place the $3$ distinct vowels into different gaps so that no two vowels touch: ${}^{4}P_{3}=4\\times3\\times2=24$ ways.||Total $=6\\times24=144$."
    ],
    "answer": "$144$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.67 (also NCERT Exemplar Solved Example 15)",
    "tags": [
      "Gap method",
      "No two together"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-011",
    "chapter": "Permutations and Combinations",
    "topic": "Block method",
    "level": "Medium",
    "prompt": "Three married couples are to be seated in a row having six seats in a cinema hall. If spouses are to be seated next to each other, in how many ways can they be seated? Find also the number of ways of their seating if all the ladies sit together.",
    "steps": [
      "Treat each couple as one block. The $3$ blocks arrange in $3!$ ways, and inside each block the spouses can swap in $2!$ ways.||Hence $3!\\times2!\\times2!\\times2!=48$.",
      "If all the ladies sit together, block the $3$ ladies; with the $3$ men there are $4$ objects, arranged in $4!$ ways, and the ladies arrange inside their block in $3!$ ways.||Hence $4!\\times3!=144$."
    ],
    "answer": "Spouses together: $48$; ladies together: $144$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.66 (also NCERT Exemplar Solved Example 9)",
    "tags": [
      "Block method",
      "Seating"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-012",
    "chapter": "Permutations and Combinations",
    "topic": "Casework in selections",
    "level": "Medium",
    "prompt": "A boy has 3 library tickets and 8 books of his interest in the library. Of these 8, he does not want to borrow History Part II unless History Part I is also borrowed. In how many ways can he choose the three books to be borrowed?",
    "steps": [
      "Split according to the two History books, as on the slide; the other $6$ books are unrestricted.||Case 1: neither History book: ${}^{6}C_{3}=20$.",
      "Case 2: History Part I only: choose the other $2$ from $6$: ${}^{6}C_{2}=15$.||Case 3: both History books: choose the third from $6$: ${}^{6}C_{1}=6$.",
      "Total $=20+15+6=41$. The forbidden case, Part II without Part I, is never counted."
    ],
    "answer": "$41$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.64",
    "tags": [
      "Casework",
      "Conditional selection"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-013",
    "chapter": "Permutations and Combinations",
    "topic": "Collinear points",
    "level": "Medium",
    "prompt": "Out of 18 points in a plane, no three are in the same line except five points which are collinear. Find the number of lines that can be formed joining the points.",
    "steps": [
      "Any $2$ points determine a line, giving ${}^{18}C_{2}=153$ pairs.||But the ${}^{5}C_{2}=10$ pairs among the five collinear points all give the same single line, so they have been counted $10$ times instead of once.",
      "Correct the overcount: $153-10+1=144$."
    ],
    "answer": "$144$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.59 (also NCERT Exemplar Exercise Q4)",
    "tags": [
      "Collinear points",
      "Overcount correction"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-014",
    "chapter": "Permutations and Combinations",
    "topic": "Combinations in geometry",
    "level": "Medium",
    "prompt": "A convex polygon has 44 diagonals. Find the number of its sides.",
    "steps": [
      "For an $n$-sided polygon, every pair of vertices gives a segment, ${}^{n}C_{2}$, and $n$ of these are sides, not diagonals. So diagonals $={}^{n}C_{2}-n$.",
      "Hence $\\dfrac{n(n-1)}{2}-n=44$, i.e. $n^{2}-3n-88=0$, i.e. $(n-11)(n+8)=0$.||Reject $n=-8$; the polygon has $11$ sides. Check: ${}^{11}C_{2}-11=55-11=44$."
    ],
    "answer": "$11$ sides",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.60 (also NCERT Exemplar Exercise Q20)",
    "tags": [
      "Diagonals",
      "Quadratic equation",
      "Reject root"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-015",
    "chapter": "Permutations and Combinations",
    "topic": "Dictionary rank",
    "level": "Hard",
    "prompt": "The letters of the word ZENITH are written in all possible orders and listed as in a dictionary. How many words are possible, and what is the rank of the word ZENITH?",
    "steps": [
      "All $6$ letters are distinct, so there are $6!=720$ words. In alphabetical order the letters are E, H, I, N, T, Z.",
      "Count the words before ZENITH place by place. First letter smaller than Z: $5$ choices, each giving $5!$ words: $5\\times120=600$.||With ZE fixed, third letter smaller than N: H, I, giving $2\\times3!=12$. With ZEN fixed, fourth letter smaller than I: H, giving $1\\times2!=2$. With ZENI fixed, fifth letter smaller than T: H, giving $1\\times1!=1$.",
      "Words before ZENITH $=600+12+2+1=615$, so its rank is $615+1=616$."
    ],
    "answer": "$720$ words; rank of ZENITH is $616$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.70",
    "tags": [
      "Dictionary rank"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-016",
    "chapter": "Permutations and Combinations",
    "topic": "Dictionary rank with repeated letters",
    "level": "Hard",
    "prompt": "The letters of the word SURITI are written in all possible orders and listed as in a dictionary. Find the rank of the word SURITI.",
    "steps": [
      "The letters in alphabetical order are I, I, R, S, T, U, with I repeated twice. Count words before SURITI, dividing by $2!$ whenever both I's are still unused.",
      "First letter I: remaining letters are all distinct, $5!=120$. First letter R: remaining I, I, S, T, U give $\\dfrac{5!}{2!}=60$.||With S fixed: SI gives $4!=24$; SR gives $\\dfrac{4!}{2!}=12$; ST gives $\\dfrac{4!}{2!}=12$.",
      "With SU fixed, third letter I gives $3!=6$ words before SUR. With SURI fixed, the fifth letter I comes before T, giving $1$ word (SURIIT) before SURITI.||Total before $=120+60+24+12+12+6+1=235$, so the rank is $236$."
    ],
    "answer": "Rank $236$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.71",
    "tags": [
      "Dictionary rank",
      "Repeated letters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-017",
    "chapter": "Permutations and Combinations",
    "topic": "Permutation equations",
    "level": "Hard",
    "prompt": "Find $r$ if (i) ${}^{5}P_{r}=2\\times{}^{6}P_{r-1}$, (ii) ${}^{5}P_{r}={}^{6}P_{r-1}$.",
    "steps": [
      "Use ${}^{n}P_{r}=\\dfrac{n!}{(n-r)!}$ and cancel factorials, keeping the domain $1\\le r\\le5$ in view.||(i) $\\dfrac{5!}{(5-r)!}=2\\cdot\\dfrac{6!}{(7-r)!}$ gives $1=\\dfrac{12}{(7-r)(6-r)}$, so $(7-r)(6-r)=12$, i.e. $r^{2}-13r+30=0$, i.e. $(r-3)(r-10)=0$.",
      "$r=10$ is impossible since $r\\le5$, so $r=3$. Check: ${}^{5}P_{3}=60$ and $2\\times{}^{6}P_{2}=2\\times30=60$.",
      "(ii) Similarly $1=\\dfrac{6}{(7-r)(6-r)}$, so $(7-r)(6-r)=6$, i.e. $r^{2}-13r+36=0$, i.e. $(r-4)(r-9)=0$. Reject $r=9>5$; hence $r=4$. Check: ${}^{5}P_{4}=120={}^{6}P_{3}$."
    ],
    "answer": "(i) $r=3$  (ii) $r=4$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Ex. 6.3 Q7; Ushank slides pp.37-38",
    "tags": [
      "Factorial equations",
      "Domain check",
      "Reject root"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-018",
    "chapter": "Permutations and Combinations",
    "topic": "Combination equations",
    "level": "Medium",
    "prompt": "Determine $n$ if (i) ${}^{2n}C_{3}:{}^{n}C_{3}=12:1$, (ii) ${}^{2n}C_{3}:{}^{n}C_{3}=11:1$, where $n\\ge3$.",
    "steps": [
      "Expand both combinations and cancel: $\\dfrac{{}^{2n}C_{3}}{{}^{n}C_{3}}=\\dfrac{2n(2n-1)(2n-2)}{n(n-1)(n-2)}=\\dfrac{4(2n-1)}{n-2}$.",
      "(i) $\\dfrac{4(2n-1)}{n-2}=12$ gives $\\dfrac{2n-1}{n-2}=3$, so $2n-1=3n-6$ and $n=5$.||(ii) $\\dfrac{4(2n-1)}{n-2}=11$ gives $8n-4=11n-22$, so $3n=18$ and $n=6$.",
      "Check (ii): ${}^{12}C_{3}=220$ and ${}^{6}C_{3}=20$, and $220:20=11:1$."
    ],
    "answer": "(i) $n=5$  (ii) $n=6$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "NCERT Ex. 6.4 Q2; Ushank slides pp.20-21",
    "tags": [
      "Factorial equations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-019",
    "chapter": "Permutations and Combinations",
    "topic": "Addition principle with cases",
    "level": "Medium",
    "prompt": "Given 5 flags of different colours, how many different signals can be generated if each signal requires the use of at least 2 flags, one below the other?",
    "steps": [
      "Order matters because the flags are one below the other, so a signal of $k$ flags can be formed in ${}^{5}P_{k}$ ways. Split by the number of flags used, as in the slide's extension of the 2-flag question.",
      "$2$ flags: ${}^{5}P_{2}=20$. $3$ flags: ${}^{5}P_{3}=60$. $4$ flags: ${}^{5}P_{4}=120$. $5$ flags: ${}^{5}P_{5}=120$.||Add the disjoint cases: $20+60+120+120=320$."
    ],
    "answer": "$320$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.9 (extension of NCERT Ex. 6.1 Q6)",
    "tags": [
      "Casework",
      "Addition principle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-020",
    "chapter": "Permutations and Combinations",
    "topic": "Repetition allowed or not",
    "level": "Medium",
    "prompt": "There are 4 prizes to be distributed among 6 students. In how many ways can it be done when (a) no student gets more than one prize, (b) there is no restriction as to the number of prizes any student gets? The prizes are distinct.",
    "steps": [
      "Give the prizes one by one.||(a) The first prize can go to $6$ students, the second to $5$, the third to $4$, the fourth to $3$: $6\\times5\\times4\\times3=360$.",
      "(b) With no restriction, each of the $4$ distinct prizes can go to any of the $6$ students: $6\\times6\\times6\\times6=6^{4}=1296$."
    ],
    "answer": "(a) $360$  (b) $1296$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.63",
    "tags": [
      "Box method",
      "Repetition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-021",
    "chapter": "Permutations and Combinations",
    "topic": "Select then designate",
    "level": "Medium",
    "prompt": "How many committees of five persons with a chairperson can be selected from 12 persons?",
    "steps": [
      "Choose the chairperson first: $12$ ways.||Then choose the other $4$ committee members from the remaining $11$ persons: ${}^{11}C_{4}=330$ ways.",
      "Total $=12\\times330=3960$. (Equivalently, choose the $5$ members and then designate one of them as chairperson.)"
    ],
    "answer": "$3960$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q6 (p.122)",
    "tags": [
      "Select then designate"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-022",
    "chapter": "Permutations and Combinations",
    "topic": "General block formula",
    "level": "Hard",
    "prompt": "Find the number of permutations of $n$ distinct things taken $r$ together, in which 3 particular things must occur together. Assume $3\\le r\\le n$.",
    "steps": [
      "The $3$ particular things must be in the selection, so choose the other $r-3$ things from the remaining $n-3$: ${}^{n-3}C_{r-3}$ ways.",
      "Tie the $3$ particular things into one block. Then there are $(r-3)+1=r-2$ objects to arrange: $(r-2)!$ ways. Inside the block, the $3$ things arrange in $3!$ ways.",
      "Hence the required number is ${}^{n-3}C_{r-3}\\times(r-2)!\\times3!$."
    ],
    "answer": "${}^{n-3}C_{r-3}\\,(r-2)!\\,3!$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q9 (p.122)",
    "tags": [
      "Block method",
      "General formula",
      "Select then arrange"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-023",
    "chapter": "Permutations and Combinations",
    "topic": "Digit formation with cases",
    "level": "Medium",
    "prompt": "Find the number of integers greater than 7000 that can be formed with the digits 3, 5, 7, 8 and 9, where no digit is repeated.",
    "steps": [
      "Split by the number of digits.||Four-digit integers greater than $7000$ must start with $7$, $8$ or $9$: $3$ choices for the thousands place. The remaining $3$ places are filled from the other $4$ digits in ${}^{4}P_{3}=24$ ways. This gives $3\\times24=72$.",
      "Every five-digit integer formed from these digits is greater than $7000$, and there are $5!=120$ of them.||Total $=72+120=192$."
    ],
    "answer": "$192$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q16 (p.123)",
    "tags": [
      "Casework",
      "Digit formation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-024",
    "chapter": "Permutations and Combinations",
    "topic": "Combination equations",
    "level": "Hard",
    "prompt": "If ${}^{n}C_{r-1}=36$, ${}^{n}C_{r}=84$ and ${}^{n}C_{r+1}=126$, find ${}^{r}C_{2}$.",
    "steps": [
      "Use the ratio $\\dfrac{{}^{n}C_{r}}{{}^{n}C_{r-1}}=\\dfrac{n-r+1}{r}$. Here $\\dfrac{84}{36}=\\dfrac{7}{3}$, so $\\dfrac{n-r+1}{r}=\\dfrac{7}{3}$, giving $3n-10r+3=0$.",
      "Similarly $\\dfrac{{}^{n}C_{r+1}}{{}^{n}C_{r}}=\\dfrac{n-r}{r+1}=\\dfrac{126}{84}=\\dfrac{3}{2}$, giving $2n-5r-3=0$.||Solving the two equations: from the second, $n=\\dfrac{5r+3}{2}$; substituting in the first gives $r=3$ and then $n=9$.",
      "Check: ${}^{9}C_{2}=36$, ${}^{9}C_{3}=84$, ${}^{9}C_{4}=126$. Hence ${}^{r}C_{2}={}^{3}C_{2}=3$."
    ],
    "answer": "$3$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q15 (p.123)",
    "tags": [
      "Ratio of combinations",
      "Simultaneous equations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-025",
    "chapter": "Permutations and Combinations",
    "topic": "Complement counting",
    "level": "Medium",
    "prompt": "How many numbers are there between 99 and 1000 having at least one of their digits 7?",
    "steps": [
      "These are the three-digit numbers. Use the complement: total three-digit numbers minus those with no digit $7$.||Total $=9\\times10\\times10=900$.",
      "With no $7$: the hundreds digit has $8$ choices ($1$ to $9$ except $7$), and the tens and units digits have $9$ choices each ($0$ to $9$ except $7$): $8\\times9\\times9=648$.||Hence $900-648=252$."
    ],
    "answer": "$252$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Solved Example 2(ii) (p.116)",
    "tags": [
      "Complement",
      "Digit formation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-026",
    "chapter": "Permutations and Combinations",
    "topic": "Dictionary order with repeated letters",
    "level": "Hard",
    "prompt": "If all permutations of the letters of the word AGAIN are arranged in the order as in a dictionary, what is the 49th word?",
    "steps": [
      "The letters in alphabetical order are A, A, G, I, N. Count words by their first letter, dividing by $2!$ when both A's remain.||Starting with A: $\\dfrac{4!}{1}=24$ words (the remaining letters A, G, I, N are distinct). Starting with G: $\\dfrac{4!}{2!}=12$ words. Starting with I: $\\dfrac{4!}{2!}=12$ words.",
      "So words $1$ to $24$ start with A, $25$ to $36$ with G, and $37$ to $48$ with I. The $49$th word is the first word starting with N, i.e. N followed by the remaining letters in alphabetical order: NAAGI."
    ],
    "answer": "NAAGI",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Solved Example 5 (p.117)",
    "tags": [
      "Dictionary order",
      "Repeated letters"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-027",
    "chapter": "Permutations and Combinations",
    "topic": "Gap method, general proof",
    "level": "Hard",
    "prompt": "Suppose $m$ men and $n$ women are to be seated in a row so that no two women sit together. If $m>n$, show that the number of ways in which they can be seated is $\\dfrac{m!\\,(m+1)!}{(m-n+1)!}$.",
    "steps": [
      "Seat the men first: they can be arranged in $m!$ ways. This creates $m+1$ gaps (before, between and after the men).",
      "To keep no two women together, place at most one woman in each gap. The $n$ distinct women can be placed into the $m+1$ gaps in ${}^{m+1}P_{n}=\\dfrac{(m+1)!}{(m+1-n)!}$ ways; this is possible since $m>n$.",
      "Multiply: $m!\\times\\dfrac{(m+1)!}{(m-n+1)!}$, as required."
    ],
    "answer": "$\\dfrac{m!\\,(m+1)!}{(m-n+1)!}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Solved Example 8, Long Answer (p.118)",
    "tags": [
      "Gap method",
      "Proof",
      "General formula"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-028",
    "chapter": "Permutations and Combinations",
    "topic": "Complement counting",
    "level": "Medium",
    "prompt": "Ten different letters of the alphabet are given. Words with five letters are formed from these given letters. Find the number of words which have at least one letter repeated.",
    "steps": [
      "Use the complement. With repetition allowed, each of the $5$ places can be filled in $10$ ways: $10^{5}=100000$ words in all.",
      "Words with no letter repeated: ${}^{10}P_{5}=10\\times9\\times8\\times7\\times6=30240$.||Hence words with at least one repetition $=100000-30240=69760$."
    ],
    "answer": "$69760$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Solved Example 16 (pp.120-121)",
    "tags": [
      "Complement",
      "Repetition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-029",
    "chapter": "Permutations and Combinations",
    "topic": "Digit formation with divisibility",
    "level": "Hard",
    "prompt": "A five-digit number divisible by 3 is to be formed using the digits 0, 1, 2, 3, 4 and 5 without repetition. Find the total number of ways this can be done.",
    "steps": [
      "A number is divisible by $3$ exactly when the sum of its digits is divisible by $3$. Choose $5$ of the $6$ digits: the total $0+1+2+3+4+5=15$, so the omitted digit must itself be divisible by $3$, i.e. omit $0$ or omit $3$.",
      "Case 1: digits $1,2,3,4,5$ (omit $0$). All arrangements are five-digit: $5!=120$.||Case 2: digits $0,1,2,4,5$ (omit $3$). The first digit cannot be $0$: $4$ choices, then the remaining $4$ digits arrange in $4!$ ways, giving $4\\times24=96$.",
      "Total $=120+96=216$."
    ],
    "answer": "$216$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Objective Q31 (p.124)",
    "tags": [
      "Casework",
      "Divisibility by 3",
      "Zero restriction"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-030",
    "chapter": "Permutations and Combinations",
    "topic": "At least one of each kind",
    "level": "Medium",
    "prompt": "Given 5 different green dyes, 4 different blue dyes and 3 different red dyes, find the number of combinations of dyes which can be chosen taking at least one green and one blue dye. (Any number of red dyes, including none, may be taken.)",
    "steps": [
      "For each colour, count the non-empty selections. Green: each of the $5$ dyes is either taken or not, excluding taking none: $2^{5}-1=31$.||Blue: $2^{4}-1=15$. Red: any selection, including none: $2^{3}=8$.",
      "The choices for the three colours are independent, so multiply: $31\\times15\\times8=3720$."
    ],
    "answer": "$3720$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Objective Q40 (p.125)",
    "tags": [
      "At least one",
      "Subsets"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-031",
    "chapter": "Permutations and Combinations",
    "topic": "Casework and complement",
    "level": "Hard",
    "prompt": "A committee of 6 is to be chosen from 10 men and 7 women so as to contain at least 3 men and at least 2 women. In how many different ways can this be done if two particular women refuse to serve on the same committee?",
    "steps": [
      "First ignore the refusal. At least $3$ men and at least $2$ women in a committee of $6$ means $3$ men $+3$ women or $4$ men $+2$ women: ${}^{10}C_{3}\\times{}^{7}C_{3}+{}^{10}C_{4}\\times{}^{7}C_{2}=4200+4410=8610$.",
      "Now subtract the committees in which both particular women serve. With both of them in, we need $4$ more with at least $3$ men: either $4$ men, ${}^{10}C_{4}=210$, or $3$ men and $1$ more woman from the other $5$, ${}^{10}C_{3}\\times{}^{5}C_{1}=600$. Together: $810$.",
      "Hence the required number is $8610-810=7800$."
    ],
    "answer": "$7800$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Fill in the Blanks Q49 (p.126)",
    "tags": [
      "Casework",
      "Complement",
      "At least"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-032",
    "chapter": "Permutations and Combinations",
    "topic": "Reserved places",
    "level": "Medium",
    "prompt": "To fill 12 vacancies there are 25 candidates, of which 5 are from scheduled castes. If 3 of the vacancies are reserved for scheduled caste candidates while the rest are open to all, in how many ways can the selection be made?",
    "steps": [
      "Fill the $3$ reserved vacancies from the $5$ scheduled caste candidates: ${}^{5}C_{3}=10$ ways.",
      "The remaining $9$ vacancies are open to all, so they are filled from the $22$ candidates who remain — including the $2$ scheduled caste candidates not already selected: ${}^{22}C_{9}=497420$ ways.||Total $=10\\times497420=4974200$."
    ],
    "answer": "$4974200$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, True/False Q59 (p.127), asked as a counting question",
    "tags": [
      "Reserved places",
      "Casework"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-033",
    "chapter": "Permutations and Combinations",
    "topic": "Select then arrange",
    "level": "Medium",
    "prompt": "There are 10 persons named $P_{1},P_{2},\\ldots,P_{10}$. Out of these 10 persons, 5 persons are to be arranged in a line such that in each arrangement $P_{1}$ must occur whereas $P_{4}$ and $P_{5}$ do not occur. Find the number of such possible arrangements.",
    "steps": [
      "$P_{1}$ is in, and $P_{4},P_{5}$ are out, so the other $4$ persons are selected from the remaining $7$ persons: ${}^{7}C_{4}=35$ ways.",
      "Each selection of $5$ distinct persons can be arranged in a line in $5!=120$ ways.||Total $=35\\times120=4200$."
    ],
    "answer": "$4200$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q12 (p.123)",
    "tags": [
      "Select then arrange",
      "Must occur",
      "Must not occur"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-034",
    "chapter": "Permutations and Combinations",
    "topic": "Select then arrange",
    "level": "Medium",
    "prompt": "The English alphabet has 5 vowels and 21 consonants. How many words with two different vowels and two different consonants can be formed from the alphabet?",
    "steps": [
      "Mix of P and C: first select, then arrange. Choose $2$ vowels from $5$ and $2$ consonants from $21$.||Then arrange the $4$ chosen letters in $4!$ ways: ${}^{5}C_{2}\\times{}^{21}C_{2}\\times4!=10\\times210\\times24=50400$."
    ],
    "answer": "$50400$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.51; NCERT Miscellaneous Exercise Q8",
    "tags": [
      "Select then arrange"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-035",
    "chapter": "Permutations and Combinations",
    "topic": "Select then arrange",
    "level": "Medium",
    "prompt": "How many words, with or without meaning, each of 3 vowels and 2 consonants can be formed from the letters of the word INVOLUTE?",
    "steps": [
      "INVOLUTE has $4$ vowels (I, O, U, E) and $4$ consonants (N, V, L, T). Select first: ${}^{4}C_{3}$ ways for the vowels and ${}^{4}C_{2}$ for the consonants.||Then arrange the $5$ chosen letters in $5!$ ways: ${}^{4}C_{3}\\times{}^{4}C_{2}\\times5!=4\\times6\\times120=2880$."
    ],
    "answer": "$2880$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.57",
    "tags": [
      "Select then arrange"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-036",
    "chapter": "Permutations and Combinations",
    "topic": "Casework in selections",
    "level": "Medium",
    "prompt": "A group consists of 4 girls and 7 boys. In how many ways can a team of 5 members be selected if the team has (i) no girl, (ii) at least one boy and one girl, (iii) at least 3 girls?",
    "steps": [
      "(i) No girl means all $5$ are boys: ${}^{7}C_{5}=21$.",
      "(ii) Total teams ${}^{11}C_{5}=462$, minus the $21$ all-boy teams (an all-girl team is impossible, as there are only $4$ girls): $462-21=441$.",
      "(iii) Split into cases: $3$ girls and $2$ boys, or $4$ girls and $1$ boy.||${}^{4}C_{3}\\times{}^{7}C_{2}+{}^{4}C_{4}\\times{}^{7}C_{1}=84+7=91$."
    ],
    "answer": "(i) $21$  (ii) $441$  (iii) $91$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.58",
    "tags": [
      "Casework",
      "Combinations",
      "Complement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-037",
    "chapter": "Permutations and Combinations",
    "topic": "Casework in selections",
    "level": "Medium",
    "prompt": "In a village, there are 87 families, of which 52 families have at most 2 children. In a rural development programme, 20 families are to be chosen for assistance, of which at least 18 families must have at most 2 children. In how many ways can the choice be made?",
    "steps": [
      "Split the $87$ families into $52$ with at most $2$ children and $35$ others. At least $18$ of the $20$ chosen must come from the first group, so split into cases.||$18$ from the first group and $2$ from the second: ${}^{52}C_{18}\\times{}^{35}C_{2}$; $19$ and $1$: ${}^{52}C_{19}\\times{}^{35}C_{1}$; $20$ and $0$: ${}^{52}C_{20}\\times{}^{35}C_{0}$.",
      "Add the disjoint cases: ${}^{52}C_{18}\\times{}^{35}C_{2}+{}^{52}C_{19}\\times{}^{35}C_{1}+{}^{52}C_{20}$."
    ],
    "answer": "${}^{52}C_{18}\\times{}^{35}C_{2}+{}^{52}C_{19}\\times{}^{35}C_{1}+{}^{52}C_{20}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.65",
    "tags": [
      "Casework",
      "Combinations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-038",
    "chapter": "Permutations and Combinations",
    "topic": "Dictionary rank",
    "level": "Medium",
    "prompt": "The letters of the word MOTAR are written in all possible orders and listed as in a dictionary. Find the rank of the word MOTAR.",
    "steps": [
      "Alphabetical order of the letters: A, M, O, R, T. Count complete blocks before MOTAR, as on the slide.||Words starting with A: $4!=24$. Words starting with MA: $3!=6$. Words starting with MOA: $2!=2$. Words starting with MOR: $2!=2$.",
      "These give $24+6+2+2=34$ words before MOTAR, so MOTAR is the $35$th word."
    ],
    "answer": "Rank $35$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.68",
    "tags": [
      "Dictionary rank"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-permutations-and-combinations-039",
    "chapter": "Permutations and Combinations",
    "topic": "Dictionary rank",
    "level": "Medium",
    "prompt": "The letters of the word RANDOM are written in all possible orders and listed as in a dictionary. Find the rank of the word RANDOM.",
    "steps": [
      "Alphabetical order of the letters: A, D, M, N, O, R. Count complete blocks before RANDOM.||Words starting with A, D, M, N or O: $5\\times5!=600$. Words starting with RAD: $3!=6$. Words starting with RAM: $3!=6$.",
      "That is $612$ words before RANDMO, so RANDMO is $613$th and RANDOM is $614$th."
    ],
    "answer": "Rank $614$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.69",
    "tags": [
      "Dictionary rank"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-001",
    "chapter": "Probability",
    "topic": "Events and mutually exclusive events",
    "level": "Medium",
    "prompt": "A pair of dice is rolled and the numbers are recorded. Describe $A$: sum greater than $8$, $B$: $2$ occurs on either die, $C$: sum is at least $7$ and a multiple of $3$. Which pairs are mutually exclusive?",
    "steps": [
      "Total outcomes $=6^2=36$. $A=\\{(3,6),(4,5),(4,6),(5,4),(5,5),(5,6),(6,3),(6,4),(6,5),(6,6)\\}$.",
      "$B=\\{(1,2),(2,1),(2,2),(2,3),(2,4),(2,5),(2,6),(3,2),(4,2),(5,2),(6,2)\\}$. For $C$ the sum is $9$ or $12$: $C=\\{(3,6),(4,5),(5,4),(6,3),(6,6)\\}$.",
      "Check intersections: $A\\cap B=\\phi$ and $B\\cap C=\\phi$, but $A\\cap C=C\\ne\\phi$."
    ],
    "answer": "$A,B$ and $B,C$ are mutually exclusive; $A,C$ are not.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.9 (NCERT Ex.14.1 Q3)",
    "tags": [
      "Sample space",
      "Mutually exclusive",
      "Enumeration"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-002",
    "chapter": "Probability",
    "topic": "Types of events",
    "level": "Medium",
    "prompt": "Three coins are tossed once. $A$: three heads, $B$: two heads and one tail, $C$: three tails, $D$: head on the first coin. Which events are (i) mutually exclusive, (ii) simple, (iii) compound?",
    "steps": [
      "$S=\\{HHH,HHT,HTH,THH,TTT,TTH,THT,HTT\\}$, total outcomes $2^3=8$.",
      "$A=\\{HHH\\}$, $B=\\{HHT,HTH,THH\\}$, $C=\\{TTT\\}$, $D=\\{HHH,HHT,HTH,HTT\\}$.",
      "Pairs with empty intersection are $A\\!-\\!B$, $A\\!-\\!C$, $B\\!-\\!C$, $C\\!-\\!D$ (note $B\\cap D=\\{HHT,HTH\\}\\ne\\phi$). One-element events are simple; the rest here are compound."
    ],
    "answer": "(i) $A,B$; $A,C$; $B,C$; $C,D$ (ii) $A,C$ simple (iii) $B,D$ compound.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.10 (NCERT Ex.14.1 Q4)",
    "tags": [
      "Sample space",
      "Mutually exclusive",
      "Simple event"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-003",
    "chapter": "Probability",
    "topic": "Axiomatic probability",
    "level": "Medium",
    "prompt": "Which assignments cannot be valid probabilities for $S=\\{\\omega_1,\\dots,\\omega_7\\}$? (a) $0.1,0.01,0.05,0.03,0.01,0.2,0.6$ (b) $\\frac17$ each (c) $0.1,0.2,0.3,0.4,0.5,0.6,0.7$ (d) $-0.1,0.2,0.3,0.4,-0.2,0.1,0.3$ (e) $\\frac1{14},\\frac2{14},\\frac3{14},\\frac4{14},\\frac5{14},\\frac6{14},\\frac{15}{14}$",
    "steps": [
      "Ushank Sir's check: every $P(\\omega_i)$ must satisfy $0\\le P(\\omega_i)\\le1$ and all must sum to $1$.",
      "(a) sum $=1.00$, valid. (b) sum $=7\\cdot\\frac17=1$, valid. (c) sum $=2.8\\ne1$, invalid.",
      "(d) has negative entries, invalid. (e) $\\frac{15}{14}>1$ and sum $=\\frac{36}{14}>1$, invalid."
    ],
    "answer": "(c), (d) and (e) are not valid; (a) and (b) are valid.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.11 (NCERT Ex.14.2 Q1)",
    "tags": [
      "Axioms",
      "Validity check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-004",
    "chapter": "Probability",
    "topic": "Sample space and equally likely outcomes",
    "level": "Medium",
    "prompt": "A fair coin is tossed four times. A person wins Rs. $1$ for each head and loses Rs. $1.50$ for each tail. How many different amounts can the person have after four tosses, and what is the probability of each amount?",
    "steps": [
      "Total outcomes $=2^4=16$. If $h$ heads occur, amount $=h-1.5(4-h)=2.5h-6$, so $h=4,3,2,1,0$ gives Rs. $4$, Rs. $1.50$, $-Rs. 1$, $-Rs. 3.50$, $-Rs. 6$: five amounts.",
      "Count outcomes by choosing head positions: $\\binom44=1$, $\\binom43=4$, $\\binom42=6$, $\\binom41=4$, $\\binom40=1$.",
      "Divide by $16$; check $1+4+6+4+1=16$."
    ],
    "answer": "Rs. $4:\\frac1{16}$, Rs. $1.50:\\frac14$, $-$Rs. $1:\\frac38$, $-$Rs. $3.50:\\frac14$, $-$Rs. $6:\\frac1{16}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.16 (NCERT Ex.14.2 Q7)",
    "tags": [
      "Sample space",
      "Case work",
      "Complement check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-005",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "Events $E$ and $F$ satisfy $P(\\text{not }E\\text{ or not }F)=0.25$. State whether $E$ and $F$ are mutually exclusive.",
    "steps": [
      "By De Morgan, $(\\text{not }E)\\cup(\\text{not }F)=(E\\cap F)'$.",
      "So $0.25=P((E\\cap F)')=1-P(E\\cap F)$, giving $P(E\\cap F)=0.75$.",
      "Mutually exclusive events need $P(E\\cap F)=0$; here it is $0.75\\ne0$."
    ],
    "answer": "$E$ and $F$ are not mutually exclusive.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.19 (NCERT Ex.14.2 Q16)",
    "tags": [
      "De Morgan",
      "Complement",
      "Mutually exclusive"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-006",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "The probability that a student passes both English and Hindi is $0.5$ and the probability of passing neither is $0.1$. If the probability of passing English is $0.75$, find the probability of passing Hindi.",
    "steps": [
      "Let $E,H$ be passing English, Hindi. Passing at least one is the complement of passing neither: $P(E\\cup H)=1-0.1=0.90$.",
      "Addition rule: $P(E\\cup H)=P(E)+P(H)-P(E\\cap H)$, so $0.90=0.75+P(H)-0.5$.",
      "Hence $P(H)=0.90-0.25=0.65$, which lies in $[0,1]$ as required."
    ],
    "answer": "$0.65$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.23 (NCERT Ex.14.2 Q20)",
    "tags": [
      "Addition rule",
      "Complement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-007",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "In a class of $60$ students, $30$ opted for NCC, $32$ for NSS and $24$ for both. One student is selected at random. Find the probability that the student opted for (i) NCC or NSS, (ii) neither, (iii) NSS but not NCC.",
    "steps": [
      "$P(\\text{NCC})=\\frac{30}{60}$, $P(\\text{NSS})=\\frac{32}{60}$, $P(\\text{both})=\\frac{24}{60}$.",
      "(i) $P(\\text{or})=\\frac{30+32-24}{60}=\\frac{38}{60}=\\frac{19}{30}$. (ii) Neither $=1-\\frac{38}{60}=\\frac{22}{60}=\\frac{11}{30}$.",
      "(iii) NSS only $=P(\\text{NSS})-P(\\text{both})=\\frac{32-24}{60}=\\frac{8}{60}=\\frac2{15}$. Check regions: $6+24+8+22=60$."
    ],
    "answer": "(i) $\\frac{19}{30}$ (ii) $\\frac{11}{30}$ (iii) $\\frac2{15}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.24 (NCERT Ex.14.2 Q21)",
    "tags": [
      "Addition rule",
      "Complement",
      "Venn regions"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-008",
    "chapter": "Probability",
    "topic": "Combinations in probability",
    "level": "Hard",
    "prompt": "A box contains $10$ red, $20$ blue and $30$ green marbles. Five marbles are drawn. Find the probability that (i) all are blue, (ii) at least one is green.",
    "steps": [
      "Total ways $=\\binom{60}{5}$. (i) All blue: choose $5$ from $20$ blue, so $P=\\frac{\\binom{20}{5}}{\\binom{60}{5}}=\\frac{34}{11977}$.",
      "(ii) Use complement: no green means choose $5$ from the $30$ non-green marbles, $P(\\text{no green})=\\frac{\\binom{30}{5}}{\\binom{60}{5}}$.",
      "$P(\\text{at least one green})=1-\\frac{\\binom{30}{5}}{\\binom{60}{5}}=\\frac{4367}{4484}\\approx0.974$."
    ],
    "answer": "(i) $\\frac{34}{11977}$ (ii) $\\frac{4367}{4484}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.26 (NCERT Misc. Ex. Q1)",
    "tags": [
      "Combinations",
      "Complement",
      "At least one"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-009",
    "chapter": "Probability",
    "topic": "Combinations in probability",
    "level": "Hard",
    "prompt": "In a lottery $10{,}000$ tickets are sold and ten equal prizes are awarded. Find the probability of not getting a prize if you buy (a) one ticket, (b) two tickets, (c) ten tickets.",
    "steps": [
      "Non-prize tickets $=10000-10=9990$. (a) $P=\\frac{9990}{10000}=\\frac{999}{1000}$.",
      "(b) Both tickets must come from the $9990$ non-prize tickets: $P=\\frac{\\binom{9990}{2}}{\\binom{10000}{2}}=\\frac{1108779}{1111000}\\approx0.9980$.",
      "(c) $P=\\frac{\\binom{9990}{10}}{\\binom{10000}{10}}\\approx0.9900$. Each extra ticket can only lower the no-prize probability, as the values confirm."
    ],
    "answer": "(a) $\\frac{999}{1000}$ (b) $\\frac{\\binom{9990}{2}}{\\binom{10000}{2}}$ (c) $\\frac{\\binom{9990}{10}}{\\binom{10000}{10}}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.28 (NCERT Misc. Ex. Q4)",
    "tags": [
      "Combinations",
      "Complement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-010",
    "chapter": "Probability",
    "topic": "Combinations in probability",
    "level": "Medium",
    "prompt": "Out of $100$ students, two sections of $40$ and $60$ are formed. You and your friend are among the $100$. Find the probability that you both enter (a) the same section, (b) different sections.",
    "steps": [
      "Total ways to place the pair $=\\binom{100}{2}$. (a) Same section: $\\binom{40}{2}+\\binom{60}{2}$ ways.",
      "$P(\\text{same})=\\frac{\\binom{40}{2}+\\binom{60}{2}}{\\binom{100}{2}}=\\frac{780+1770}{4950}=\\frac{17}{33}$.",
      "(b) Different sections: $40\\cdot60$ ways, $P=\\frac{2400}{4950}=\\frac{16}{33}$. Check $\\frac{17}{33}+\\frac{16}{33}=1$."
    ],
    "answer": "(a) $\\frac{17}{33}$ (b) $\\frac{16}{33}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.29 (NCERT Misc. Ex. Q5)",
    "tags": [
      "Combinations",
      "Case work",
      "Complement check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-011",
    "chapter": "Probability",
    "topic": "Permutations in probability",
    "level": "Hard",
    "prompt": "Four-digit numbers greater than $5000$ are randomly formed from the digits $0,1,3,5,7$. Find the probability that the number is divisible by $5$ when (i) digits may repeat, (ii) repetition is not allowed.",
    "steps": [
      "Box method (Ushank Sir): thousands digit is $5$ or $7$; divisible by $5$ needs units digit $0$ or $5$.",
      "(i) Total $=2\\cdot5^3-1=249$ (subtract $5000$, which is not $>5000$). Favourable: thousands $7$: $1\\cdot5\\cdot5\\cdot2=50$; thousands $5$: $25$ middle choices $\\times2$ units, minus $5000$ itself $=49$. Total $99$, so $P=\\frac{99}{249}=\\frac{33}{83}$.",
      "(ii) Total $=2\\cdot4\\cdot3\\cdot2=48$. Favourable by thousands digit: start $5$: units must be $0$, middle $3\\cdot2=6$; start $7$: units $0$ or $5$, middle $3\\cdot2$ each, $12$. Total $18$, so $P=\\frac{18}{48}=\\frac38$."
    ],
    "answer": "(i) $\\frac{33}{83}$ (ii) $\\frac38$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.30 (NCERT Misc. Ex. Q9)",
    "tags": [
      "Box method",
      "Case work",
      "Digit formation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-012",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "Check whether $P(A),P(B)$ are consistently defined: (i) $P(A)=0.5$, $P(B)=0.7$, $P(A\\cap B)=0.6$; (ii) $P(A)=0.5$, $P(B)=0.4$, $P(A\\cup B)=0.8$.",
    "steps": [
      "Consistency needs every Venn region non-negative; in particular $P(A\\cap B)\\le P(A)$ and $P(A\\cap B)\\le P(B)$.",
      "(i) $P(A\\cap B)=0.6>0.5=P(A)$, impossible. Not consistently defined.",
      "(ii) $P(A\\cap B)=P(A)+P(B)-P(A\\cup B)=0.5+0.4-0.8=0.1$. Regions are $0.4,0.3,0.1,0.2$, all non-negative, so it is consistent."
    ],
    "answer": "(i) No (ii) Yes.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 14.2 Q12",
    "tags": [
      "Consistency",
      "Venn regions",
      "Addition rule"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-013",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "Two students Anil and Ashima appeared in an examination. $P(\\text{Anil qualifies})=0.05$, $P(\\text{Ashima qualifies})=0.10$, $P(\\text{both qualify})=0.02$. Find the probability that (a) neither qualifies, (b) at least one does not qualify, (c) exactly one qualifies.",
    "steps": [
      "$P(\\text{at least one qualifies})=0.05+0.10-0.02=0.13$ by the addition rule.",
      "(a) Neither $=1-0.13=0.87$. (b) At least one does not qualify $=1-P(\\text{both qualify})=1-0.02=0.98$.",
      "(c) Exactly one $=(0.05-0.02)+(0.10-0.02)=0.11$. Check regions: $0.03+0.08+0.02+0.87=1$."
    ],
    "answer": "(a) $0.87$ (b) $0.98$ (c) $0.11$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Example 12 (Miscellaneous Examples)",
    "tags": [
      "Addition rule",
      "Complement",
      "Venn regions"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-014",
    "chapter": "Probability",
    "topic": "Permutations in probability",
    "level": "Hard",
    "prompt": "Three letters are dictated to three persons and an envelope is addressed to each. The letters are inserted at random, one per envelope. Find the probability that at least one letter is in its proper envelope.",
    "steps": [
      "Total arrangements of $3$ letters $=3!=6$, all equally likely.",
      "Enumerate: all correct ($1$ way) and exactly one correct ($3$ ways: choose the correct letter, the other two must swap). So favourable $=4$.",
      "$P=\\frac46=\\frac23$. Complement check: derangements of $3$ are the two cyclic shifts, $1-\\frac26=\\frac23$."
    ],
    "answer": "$\\frac23$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q6",
    "tags": [
      "Enumeration",
      "Complement",
      "Derangement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-015",
    "chapter": "Probability",
    "topic": "Permutations in probability",
    "level": "Medium",
    "prompt": "Veena visits four cities $A,B,C,D$ in random order. Find the probability that she visits (i) $A$ before $B$, (ii) $A$ before $B$ and $B$ before $C$, (iii) $A$ first and $B$ last, (iv) $A$ first or second, (v) $A$ just before $B$.",
    "steps": [
      "Total orders $=4!=24$. (i) Half have $A$ before $B$: $P=\\frac{12}{24}=\\frac12$. (ii) Among $A,B,C$ all $3!$ relative orders are equally likely and one is $A\u003cB\u003cC$: $P=\\frac16$.",
      "(iii) Fix $A$ first, $B$ last; $C,D$ arrange in $2!$ ways: $P=\\frac2{24}=\\frac1{12}$. (iv) $A$ is equally likely in any of $4$ positions: $P=\\frac24=\\frac12$.",
      "(v) Glue $AB$ as one block: $3!$ orders, $P=\\frac6{24}=\\frac14$."
    ],
    "answer": "(i) $\\frac12$ (ii) $\\frac16$ (iii) $\\frac1{12}$ (iv) $\\frac12$ (v) $\\frac14$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Example 14",
    "tags": [
      "Permutations",
      "Block method",
      "Symmetry"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-016",
    "chapter": "Probability",
    "topic": "Combinations in probability",
    "level": "Hard",
    "prompt": "A hand of $7$ cards is drawn from a well-shuffled deck of $52$ cards. Find the probability it contains (i) all $4$ kings, (ii) exactly $3$ kings, (iii) at least $3$ kings.",
    "steps": [
      "Total hands $=\\binom{52}{7}$. (i) Take all $4$ kings and $3$ from the other $48$: $P=\\frac{\\binom{48}{3}}{\\binom{52}{7}}=\\frac1{7735}$.",
      "(ii) Exactly $3$ kings: $\\binom43\\binom{48}{4}$ hands, $P=\\frac{\\binom43\\binom{48}{4}}{\\binom{52}{7}}=\\frac9{1547}$.",
      "(iii) At least $3$ kings $=$ exactly $3$ or $4$ (mutually exclusive): $P=\\frac9{1547}+\\frac1{7735}=\\frac{46}{7735}$."
    ],
    "answer": "(i) $\\frac1{7735}$ (ii) $\\frac9{1547}$ (iii) $\\frac{46}{7735}$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Example 15",
    "tags": [
      "Combinations",
      "Cards",
      "At least one"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-017",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Hard",
    "prompt": "If $A,B,C$ are three events, prove that $P(A\\cup B\\cup C)=P(A)+P(B)+P(C)-P(A\\cap B)-P(A\\cap C)-P(B\\cap C)+P(A\\cap B\\cap C)$.",
    "steps": [
      "Set $E=B\\cup C$. Then $P(A\\cup B\\cup C)=P(A\\cup E)=P(A)+P(E)-P(A\\cap E)$ by the two-event addition rule.",
      "$P(E)=P(B)+P(C)-P(B\\cap C)$. Also $A\\cap E=(A\\cap B)\\cup(A\\cap C)$, so $P(A\\cap E)=P(A\\cap B)+P(A\\cap C)-P(A\\cap B\\cap C)$.",
      "Substituting gives $P(A)+P(B)+P(C)-P(B\\cap C)-P(A\\cap B)-P(A\\cap C)+P(A\\cap B\\cap C)$, as required."
    ],
    "answer": "Proved by applying the two-event addition rule twice.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Example 16",
    "tags": [
      "Proving",
      "Addition rule",
      "Inclusion-exclusion"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-018",
    "chapter": "Probability",
    "topic": "Permutations in probability",
    "level": "Medium",
    "prompt": "The letters of the word ALGORITHM are arranged at random in a row. Find the probability that the letters $G,O,R$ remain together as a unit.",
    "steps": [
      "ALGORITHM has $9$ distinct letters, total arrangements $9!$.",
      "Treat $G,O,R$ as one block: $7$ objects arrange in $7!$ ways, and inside the block $G,O,R$ arrange in $3!$ ways.",
      "$P=\\frac{7!\\cdot3!}{9!}=\\frac6{9\\cdot8}=\\frac1{12}$."
    ],
    "answer": "$\\frac1{12}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Q1",
    "tags": [
      "Block method",
      "Permutations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-019",
    "chapter": "Probability",
    "topic": "Permutations in probability",
    "level": "Medium",
    "prompt": "Six new employees, two of whom are married to each other, are assigned six desks in a row at random. Find the probability that the married couple get non-adjacent desks.",
    "steps": [
      "Total assignments $=6!$. Count adjacent first (complement method): glue the couple into one block, $5!$ arrangements, with $2!$ orders inside.",
      "$P(\\text{adjacent})=\\frac{5!\\cdot2!}{6!}=\\frac13$.",
      "$P(\\text{non-adjacent})=1-\\frac13=\\frac23$."
    ],
    "answer": "$\\frac23$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Q2",
    "tags": [
      "Block method",
      "Complement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-020",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "An integer from $1$ through $1000$ is chosen at random. Find the probability that it is a multiple of $2$ or a multiple of $9$.",
    "steps": [
      "Multiples of $2$: $500$. Multiples of $9$: $\\lfloor1000/9\\rfloor=111$. Multiples of both are multiples of $18$: $\\lfloor1000/18\\rfloor=55$.",
      "By inclusion-exclusion, favourable $=500+111-55=556$ out of $1000$.",
      "$P=\\frac{556}{1000}=\\frac{139}{250}=0.556$."
    ],
    "answer": "$\\frac{139}{250}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Q3",
    "tags": [
      "Inclusion-exclusion",
      "Counting multiples"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-021",
    "chapter": "Probability",
    "topic": "Sample space and equally likely outcomes",
    "level": "Hard",
    "prompt": "An experiment consists of rolling a die until a $2$ appears. How many elements of the sample space correspond to the event that the $2$ appears (i) on the $k$-th roll, (ii) not later than the $k$-th roll?",
    "steps": [
      "(i) The first $k-1$ rolls must each avoid $2$ ($5$ choices each) and the $k$-th roll is $2$ ($1$ choice): $5^{\\,k-1}$ outcomes.",
      "(ii) Add the counts for first appearance on rolls $1,2,\\dots,k$: $1+5+5^2+\\dots+5^{\\,k-1}$.",
      "This geometric sum equals $\\frac{5^k-1}{5-1}=\\frac{5^k-1}{4}$."
    ],
    "answer": "(i) $5^{\\,k-1}$ (ii) $\\frac{5^k-1}{4}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Q4",
    "tags": [
      "Sample space",
      "Geometric series",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-022",
    "chapter": "Probability",
    "topic": "Axiomatic probability",
    "level": "Medium",
    "prompt": "A die is loaded so that each odd number is twice as likely to occur as each even number. Find $P(G)$, where $G$ is the event that a number greater than $3$ occurs on a single roll.",
    "steps": [
      "Let each even face have probability $p$; each odd face then has probability $2p$. Outcomes are not equally likely, so do not use favourable/total.",
      "Sum of probabilities: $3(2p)+3p=9p=1$, so $p=\\frac19$ and each odd face has probability $\\frac29$.",
      "$G=\\{4,5,6\\}$, so $P(G)=\\frac19+\\frac29+\\frac19=\\frac49$."
    ],
    "answer": "$\\frac49$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Q5",
    "tags": [
      "Unequal probabilities",
      "Axioms"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-023",
    "chapter": "Probability",
    "topic": "Axiomatic probability",
    "level": "Medium",
    "prompt": "Four candidates $A,B,C,D$ apply to coach a school cricket team. $A$ is twice as likely to be selected as $B$; $B$ and $C$ have the same chance; $C$ is twice as likely as $D$. Find the probability that (a) $C$ is selected, (b) $A$ is not selected.",
    "steps": [
      "Let $P(D)=x$. Then $P(C)=2x$, $P(B)=2x$, $P(A)=4x$.",
      "Exactly one is selected, so $4x+2x+2x+x=9x=1$, giving $x=\\frac19$.",
      "(a) $P(C)=\\frac29$. (b) $P(A\\text{ not selected})=1-\\frac49=\\frac59$."
    ],
    "answer": "(a) $\\frac29$ (b) $\\frac59$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Q9",
    "tags": [
      "Unequal probabilities",
      "Complement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-024",
    "chapter": "Probability",
    "topic": "Sample space and equally likely outcomes",
    "level": "Hard",
    "prompt": "One urn contains two black balls $B_1,B_2$ and one white ball; a second urn contains one black ball and two white balls $W_1,W_2$. One urn is chosen at random, then two balls are drawn from it without replacement. Find the probability that (a) both balls are black, (b) the balls are of opposite colours.",
    "steps": [
      "List ordered outcomes. Urn 1: $B_1B_2,B_2B_1,B_1W,B_2W,WB_1,WB_2$. Urn 2: $W_1W_2,W_2W_1,W_1B,W_2B,BW_1,BW_2$. Total $12$, each with probability $\\frac12\\cdot\\frac13\\cdot\\frac12=\\frac1{12}$, so equally likely.",
      "(a) Both black: $B_1B_2,B_2B_1$, so $P=\\frac2{12}=\\frac16$.",
      "(b) Opposite colours: $4$ outcomes from each urn, $8$ in all, so $P=\\frac8{12}=\\frac23$. Check: both white also has probability $\\frac16$, and $\\frac16+\\frac23+\\frac16=1$."
    ],
    "answer": "(a) $\\frac16$ (b) $\\frac23$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Long Answer Q12",
    "tags": [
      "Sample space",
      "Enumeration",
      "Without replacement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-025",
    "chapter": "Probability",
    "topic": "Permutations in probability",
    "level": "Hard",
    "prompt": "The letters of the word ASSASSINATION are arranged at random. Find the probability that no two $A$'s come together.",
    "steps": [
      "ASSASSINATION has $13$ letters: $3$ $A$'s, $4$ $S$'s, $2$ $I$'s, $2$ $N$'s, $1$ $T$, $1$ $O$. Total arrangements $=\\frac{13!}{3!\\,4!\\,2!\\,2!}$.",
      "Gap method: arrange the $10$ non-$A$ letters in $\\frac{10!}{4!\\,2!\\,2!}$ ways; this creates $11$ gaps. Place the $3$ identical $A$'s in $3$ different gaps: $\\binom{11}{3}$ ways.",
      "$P=\\frac{\\frac{10!}{4!\\,2!\\,2!}\\binom{11}{3}}{\\frac{13!}{3!\\,4!\\,2!\\,2!}}=\\frac{15}{26}$."
    ],
    "answer": "$\\frac{15}{26}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Long Answer Q14(d)",
    "tags": [
      "Gap method",
      "Repeated letters",
      "Permutations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-026",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "A card is drawn from a deck of $52$ cards. Find the probability of getting a king or a heart or a red card.",
    "steps": [
      "Count favourable cards directly: all $26$ red cards qualify (hearts are already red), plus the $2$ black kings. Favourable $=28$.",
      "Check by inclusion-exclusion: $4+13+26-1-2-13+1=28$.",
      "$P=\\frac{28}{52}=\\frac7{13}$."
    ],
    "answer": "$\\frac7{13}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Long Answer Q15",
    "tags": [
      "Cards",
      "Inclusion-exclusion"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-027",
    "chapter": "Probability",
    "topic": "Sample space and equally likely outcomes",
    "level": "Medium",
    "prompt": "In a non-leap year, find the probability of having $53$ Tuesdays or $53$ Wednesdays.",
    "steps": [
      "A non-leap year has $365=52\\cdot7+1$ days, so every weekday occurs $52$ times and one extra weekday occurs a $53$rd time.",
      "The extra day is equally likely to be any of the $7$ weekdays; $2$ of them (Tuesday, Wednesday) are favourable.",
      "$P=\\frac27$."
    ],
    "answer": "$\\frac27$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Objective Q18",
    "tags": [
      "Case work",
      "Equally likely outcomes"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-028",
    "chapter": "Probability",
    "topic": "Combinations in probability",
    "level": "Medium",
    "prompt": "Three numbers are chosen at random from $1$ to $20$. Find the probability that they are not consecutive.",
    "steps": [
      "Total choices $=\\binom{20}{3}=1140$.",
      "Consecutive triples are $(1,2,3),(2,3,4),\\dots,(18,19,20)$: $18$ of them. Use the complement.",
      "$P(\\text{not consecutive})=1-\\frac{18}{1140}=\\frac{187}{190}$."
    ],
    "answer": "$\\frac{187}{190}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Objective Q19",
    "tags": [
      "Combinations",
      "Complement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-029",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "If $A$ and $B$ are mutually exclusive events, prove that $P(A)\\le P(B')$.",
    "steps": [
      "Mutually exclusive means $A\\cap B=\\phi$, so every outcome in $A$ lies outside $B$: $A\\subseteq B'$.",
      "A subset cannot have larger probability than the set containing it, so $P(A)\\le P(B')$.",
      "Equality can occur, e.g. $A=B'$, so the inequality cannot be made strict in general."
    ],
    "answer": "$P(A)\\le P(B')$, proved.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Objective Q23",
    "tags": [
      "Proving",
      "Mutually exclusive",
      "Complement"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-030",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Hard",
    "prompt": "If $P(A\\cup B)=P(A\\cap B)$ for events $A$ and $B$, prove that $P(A)=P(B)$.",
    "steps": [
      "Since $A\\cap B\\subseteq A\\subseteq A\\cup B$, we have $P(A\\cap B)\\le P(A)\\le P(A\\cup B)$.",
      "The two ends are equal by hypothesis, so $P(A)=P(A\\cap B)=P(A\\cup B)$.",
      "Similarly $A\\cap B\\subseteq B\\subseteq A\\cup B$ gives $P(B)=P(A\\cap B)$. Hence $P(A)=P(B)$."
    ],
    "answer": "$P(A)=P(B)$, proved.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Objective Q24",
    "tags": [
      "Proving",
      "Subset inequality"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-031",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "The probability that $A$ fails an examination is $0.2$ and that $B$ fails is $0.3$. Show that the probability that either $A$ or $B$ fails is at most $0.5$, and find its smallest possible value.",
    "steps": [
      "Let $E,F$ be the failure events. $P(E\\cup F)=P(E)+P(F)-P(E\\cap F)=0.5-P(E\\cap F)$.",
      "Since $P(E\\cap F)\\ge0$, $P(E\\cup F)\\le0.5$, with equality only if they never fail together.",
      "Also $P(E\\cap F)\\le\\min(0.2,0.3)=0.2$, so $P(E\\cup F)\\ge0.5-0.2=0.3$."
    ],
    "answer": "At most $0.5$; smallest possible value $0.3$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Objective Q27",
    "tags": [
      "Addition rule",
      "Bounds",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-032",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "If $E$ and $F$ are events such that $P(E)=\\frac14$, $P(F)=\\frac12$ and $P(E\\text{ and }F)=\\frac18$, find (i) $P(E\\text{ or }F)$, (ii) $P(\\text{not }E\\text{ and not }F)$.",
    "steps": [
      "\"Or\" means union and \"and\" means intersection, so $P(E\\cup F)=P(E)+P(F)-P(E\\cap F)$.||Substitute: $P(E\\cup F)=\\frac14+\\frac12-\\frac18=\\frac{2+4-1}{8}=\\frac58$.",
      "\"Not $E$ and not $F$\" is the complement of $E$ or $F$: neither event occurs.||So $P(\\text{not }E\\text{ and not }F)=1-P(E\\cup F)=1-\\frac58=\\frac38$."
    ],
    "answer": "(i) $\\frac58$ (ii) $\\frac38$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.18 (NCERT Ex.14.2 Q9)",
    "tags": [
      "Addition rule",
      "Complement",
      "De Morgan",
      "Neither event"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-probability-033",
    "chapter": "Probability",
    "topic": "Addition and complement rules",
    "level": "Medium",
    "prompt": "In an entrance test graded on the basis of two examinations, the probability of a randomly chosen student passing the first examination is $0.8$ and the probability of passing the second examination is $0.7$. The probability of passing at least one of them is $0.95$. What is the probability of passing both?",
    "steps": [
      "Let $I$ and $II$ be the events of passing the first and second examinations. Passing at least one is $I\\cup II$, so $P(I)=0.8$, $P(II)=0.7$ and $P(I\\cup II)=0.95$.",
      "Use the addition rule in reverse: $P(I\\cup II)=P(I)+P(II)-P(I\\cap II)$.||Hence $0.95=0.8+0.7-P(I\\cap II)$, giving $P(I\\cap II)=1.5-0.95=0.55$."
    ],
    "answer": "$0.55$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.22 (NCERT Ex.14.2 Q14)",
    "tags": [
      "Addition rule",
      "At least one",
      "Reverse addition rule",
      "Word problem"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-001",
    "chapter": "Relations and Functions",
    "topic": "Functions",
    "level": "Medium",
    "prompt": "Show that $f$ is a function and $g$ is not a function, where $f(x)=\\begin{cases}x^2,&0\\le x\\le 3\\\\3x,&3\\le x\\le 10\\end{cases}$ and $g(x)=\\begin{cases}x^2,&0\\le x\\le 2\\\\3x,&2\\le x\\le 10\\end{cases}$.",
    "steps": [
      "Ushank's check: a relation is a function if no input repeats with a different output. The only doubtful input is where the two branches overlap. || For $f$ the overlap is $x=3$: $3^2=9$ and $3(3)=9$, so both branches give the same image.",
      "Every other $x$ in $[0,10]$ lies on exactly one branch, so every input has exactly one image; $f$ is a function. || For $g$ the overlap is $x=2$: $2^2=4$ but $3(2)=6$.",
      "Thus $2$ has two different images, $4$ and $6$, so $g$ is not a function."
    ],
    "answer": "$f$ is a function; $g$ is not, since $g$ gives both $4$ and $6$ at $x=2$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.29 (Miscellaneous Exercise type)",
    "tags": [
      "Function test",
      "Piecewise function",
      "Overlap check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-002",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain and range of $f(x)=\\dfrac{x^2}{1+x^2}$.",
    "steps": [
      "Denominator $1+x^2>0$ for every real $x$, so the domain is $\\mathbb{R}$. || Rewrite as Ushank does for a proper fraction: $f(x)=1-\\dfrac{1}{1+x^2}$.",
      "Since $1+x^2\\ge1$, we have $0\u003c\\dfrac1{1+x^2}\\le1$, hence $0\\le f(x)\u003c1$. || Every value in $[0,1)$ is attained: for $0\\le y\u003c1$, $y=\\dfrac{x^2}{1+x^2}$ gives $x^2=\\dfrac{y}{1-y}\\ge0$, which has a real solution $x$."
    ],
    "answer": "Domain $\\mathbb{R}$; range $[0,1)$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.39, domain-range list Q7",
    "tags": [
      "Domain check",
      "Range",
      "Proper fraction"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-003",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain and range of $f(x)=\\dfrac{x-4}{|x-4|}$.",
    "steps": [
      "The denominator is zero only at $x=4$, so the domain is $\\mathbb{R}-\\{4\\}$. || Split by the sign of $x-4$, as with the modulus function.",
      "If $x>4$, $|x-4|=x-4$ and $f(x)=1$. If $x\u003c4$, $|x-4|=-(x-4)$ and $f(x)=-1$. || Both values occur, e.g. $f(5)=1$ and $f(3)=-1$."
    ],
    "answer": "Domain $\\mathbb{R}-\\{4\\}$; range $\\{-1,1\\}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.39, domain-range list Q9",
    "tags": [
      "Domain check",
      "Modulus function",
      "Sign cases"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-004",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain and range of $f(x)=x|x|$.",
    "steps": [
      "$x|x|$ is defined for every real $x$, so the domain is $\\mathbb{R}$. || Open the modulus: $f(x)=x^2$ for $x\\ge0$ and $f(x)=-x^2$ for $x\u003c0$.",
      "On $x\\ge0$ the values cover $[0,\\infty)$; on $x\u003c0$ the values cover $(-\\infty,0)$. || Check attainment: $y\\ge0$ comes from $x=\\sqrt{y}$, and $y\u003c0$ comes from $x=-\\sqrt{-y}$."
    ],
    "answer": "Domain $\\mathbb{R}$; range $\\mathbb{R}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.39, domain-range list Q10",
    "tags": [
      "Modulus function",
      "Range",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-005",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain and range of $f(x)=\\sqrt{1+x^2}$.",
    "steps": [
      "Inside the root, $1+x^2\\ge1>0$ for all real $x$, so the domain is $\\mathbb{R}$. || Hence $f(x)=\\sqrt{1+x^2}\\ge\\sqrt1=1$.",
      "Every $y\\ge1$ is attained: $y=\\sqrt{1+x^2}$ gives $x^2=y^2-1\\ge0$, so $x=\\sqrt{y^2-1}$ works."
    ],
    "answer": "Domain $\\mathbb{R}$; range $[1,\\infty)$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.40, domain-range list Q12",
    "tags": [
      "Domain check",
      "Range",
      "Square root"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-006",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain of $f(x)=\\dfrac{x^2+3x+2}{x^2+5x+6}$.",
    "steps": [
      "Ushank's rule: domain first, cancellation later. The function is defined only where the denominator is not zero. || $x^2+5x+6=(x+2)(x+3)\\ne0$, so $x\\ne-2$ and $x\\ne-3$.",
      "Although the numerator $(x+1)(x+2)$ shares the factor $(x+2)$, cancelling does not restore $x=-2$, where the original function is undefined."
    ],
    "answer": "Domain $\\mathbb{R}-\\{-2,-3\\}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.40, domain-range list Q14",
    "tags": [
      "Domain check",
      "Rational function",
      "Cancellation trap"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-007",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Hard",
    "prompt": "Find the domain of $f(x)=\\sqrt{4-x}+\\dfrac{1}{\\sqrt{x^2-1}}$.",
    "steps": [
      "Both parts must be defined together. From $\\sqrt{4-x}$: $4-x\\ge0$, i.e. $x\\le4$. || From $\\dfrac1{\\sqrt{x^2-1}}$ the inside must be strictly positive: $x^2-1>0$.",
      "Sign chart for $x^2-1=(x-1)(x+1)>0$ gives $x\u003c-1$ or $x>1$. || Intersect with $x\\le4$: $x\u003c-1$ or $1\u003cx\\le4$. Note $x=4$ is allowed, $x=\\pm1$ are not."
    ],
    "answer": "Domain $(-\\infty,-1)\\cup(1,4]$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.41, domain-range list Q18",
    "tags": [
      "Domain check",
      "Square root",
      "Sign chart",
      "Intersection"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-008",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "If $R=\\{(x,y):x,y\\text{ are integers and }x^2+y^2=64\\}$, find $R$.",
    "steps": [
      "Since $x^2\\le64$, $|x|\\le8$, and likewise $|y|\\le8$. Test the possible squares $0,1,4,9,16,25,36,49,64$. || We need two of them adding to $64$: only $64+0$ and $0+64$ work.",
      "So either $x=\\pm8,\\ y=0$ or $x=0,\\ y=\\pm8$. || No pair with both coordinates non-zero works, e.g. $x=\\pm4$ would need $y^2=48$."
    ],
    "answer": "$R=\\{(8,0),(-8,0),(0,8),(0,-8)\\}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.25",
    "tags": [
      "Relation roster",
      "Integer solutions",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-009",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "Let $A=\\{1,2,3,4\\}$ and $B=\\{3,4,5,6\\}$. Write in roster form the relation $R=\\{(x,y):|x-y|\\le3,\\ x\\in A,\\ y\\in B\\}$.",
    "steps": [
      "Ushank's method: fix each $x$ in turn and test every $y$ in $B$. || $x=1$: $|1-y|\\le3$ gives $y=3,4$ only. $x=2$: gives $y=3,4,5$.",
      "$x=3$: $|3-y|\\le3$ for all $y\\in B$, giving $y=3,4,5,6$. || $x=4$: $|4-y|\\le3$ for all $y\\in B$, giving $y=3,4,5,6$."
    ],
    "answer": "$R=\\{(1,3),(1,4),(2,3),(2,4),(2,5),(3,3),(3,4),(3,5),(3,6),(4,3),(4,4),(4,5),(4,6)\\}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.11",
    "tags": [
      "Relation roster",
      "Modulus inequality",
      "Systematic listing"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-010",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "If $R=\\{(x,y):y=2x+7,\\ x\\in\\mathbb{R},\\ -5\\le x\\le5\\}$ is a relation, find its domain and range.",
    "steps": [
      "The first coordinates are all real $x$ with $-5\\le x\\le5$, so the domain is $[-5,5]$ — not only the integer points. || For the range, apply $y=2x+7$ to the inequality $-5\\le x\\le5$.",
      "Multiplying by $2$: $-10\\le2x\\le10$; adding $7$: $-3\\le y\\le17$. || The endpoints occur at $x=-5$ and $x=5$, and every value between occurs since $x=\\dfrac{y-7}{2}$ lies in $[-5,5]$ for $-3\\le y\\le17$."
    ],
    "answer": "Domain $[-5,5]$; range $[-3,17]$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.22",
    "tags": [
      "Domain and range",
      "Inequality",
      "Real relation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-011",
    "chapter": "Relations and Functions",
    "topic": "Cartesian product",
    "level": "Medium",
    "prompt": "The Cartesian product $A\\times A$ has $9$ elements, among which are $(-1,0)$ and $(0,1)$. Find the set $A$ and the remaining elements of $A\\times A$.",
    "steps": [
      "If $n(A)=p$, then $n(A\\times A)=p^2=9$, so $p=3$. || From $(-1,0)\\in A\\times A$, both $-1$ and $0$ are in $A$; from $(0,1)\\in A\\times A$, $1$ is also in $A$.",
      "That already gives three elements, so $A=\\{-1,0,1\\}$. || List $A\\times A$ and remove the two given pairs."
    ],
    "answer": "$A=\\{-1,0,1\\}$; remaining elements are $(-1,-1),(-1,1),(0,-1),(0,0),(1,-1),(1,0),(1,1)$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 2.1, Q10",
    "tags": [
      "Cartesian product",
      "Recovering sets",
      "Counting"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-012",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "Let $A=\\{1,2,3,4,6\\}$ and let $R$ be the relation on $A$ defined by $R=\\{(a,b):a,b\\in A,\\ b\\text{ is exactly divisible by }a\\}$. Write $R$ in roster form and find its domain and range.",
    "steps": [
      "Fix each $a$ and list its multiples inside $A$. || $a=1$: $1,2,3,4,6$; $a=2$: $2,4,6$; $a=3$: $3,6$; $a=4$: $4$; $a=6$: $6$.",
      "Collecting the pairs gives $R$. || The first coordinates used are $1,2,3,4,6$ and the second coordinates used are also $1,2,3,4,6$."
    ],
    "answer": "$R=\\{(1,1),(1,2),(1,3),(1,4),(1,6),(2,2),(2,4),(2,6),(3,3),(3,6),(4,4),(6,6)\\}$; domain $=\\{1,2,3,4,6\\}$, range $=\\{1,2,3,4,6\\}$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 2.2, Q5",
    "tags": [
      "Relation roster",
      "Divisibility",
      "Domain and range"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-013",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "Let $P=\\{4,9,25\\}$ and $Q=\\{-5,-3,-2,1,2,3,5\\}$. A relation $R$ from $P$ to $Q$ is given by '$x$ is the square of $y$'. Write $R$ in set-builder and roster form, and find its domain and range.",
    "steps": [
      "Set-builder form: $R=\\{(x,y):x=y^2,\\ x\\in P,\\ y\\in Q\\}$. || Test each $y$ in $Q$: $3^2=(-3)^2=9$, $2^2=(-2)^2=4$, $5^2=(-5)^2=25$, while $1^2=1\\notin P$.",
      "So $R=\\{(9,3),(9,-3),(4,2),(4,-2),(25,5),(25,-5)\\}$. || First coordinates give the domain $\\{4,9,25\\}$; second coordinates give the range $\\{-5,-3,-2,2,3,5\\}$. Note $1$ is in the codomain $Q$ but not in the range."
    ],
    "answer": "$R=\\{(x,y):x=y^2,\\ x\\in P,\\ y\\in Q\\}=\\{(9,3),(9,-3),(4,2),(4,-2),(25,5),(25,-5)\\}$; domain $\\{4,9,25\\}$, range $\\{-5,-3,-2,2,3,5\\}$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Example 8 (Fig. 2.6)",
    "tags": [
      "Relation roster",
      "Domain and range",
      "Codomain"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-014",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "Let $R$ be a relation from $\\mathbb{Q}$ to $\\mathbb{Q}$ defined by $R=\\{(a,b):a,b\\in\\mathbb{Q}\\text{ and }a-b\\in\\mathbb{Z}\\}$. Show that (i) $(a,a)\\in R$ for all $a\\in\\mathbb{Q}$; (ii) $(a,b)\\in R$ implies $(b,a)\\in R$; (iii) $(a,b)\\in R$ and $(b,c)\\in R$ imply $(a,c)\\in R$.",
    "steps": [
      "(i) $a-a=0\\in\\mathbb{Z}$, so $(a,a)\\in R$. || (ii) If $(a,b)\\in R$ then $a-b\\in\\mathbb{Z}$; hence $b-a=-(a-b)\\in\\mathbb{Z}$, so $(b,a)\\in R$.",
      "(iii) If $a-b\\in\\mathbb{Z}$ and $b-c\\in\\mathbb{Z}$, add them: $a-c=(a-b)+(b-c)\\in\\mathbb{Z}$, since a sum of integers is an integer. || Hence $(a,c)\\in R$."
    ],
    "answer": "All three statements are proved.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Example 19",
    "tags": [
      "Proving",
      "Relation properties",
      "Integers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-015",
    "chapter": "Relations and Functions",
    "topic": "Functions",
    "level": "Medium",
    "prompt": "Let $f$ be the subset of $\\mathbb{Z}\\times\\mathbb{Z}$ defined by $f=\\{(ab,a+b):a,b\\in\\mathbb{Z}\\}$. Is $f$ a function from $\\mathbb{Z}$ to $\\mathbb{Z}$? Justify your answer.",
    "steps": [
      "Use Ushank's repeat check: can the same first coordinate occur with two different second coordinates? || Take $a=1$, $b=6$: $(ab,a+b)=(6,7)\\in f$.",
      "Take $a=2$, $b=3$: $(ab,a+b)=(6,5)\\in f$. || The input $6$ has two different images, $7$ and $5$, so $f$ is not a function."
    ],
    "answer": "No. $(6,7)$ and $(6,5)$ both belong to $f$, so $6$ does not have a unique image.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise, Q11",
    "tags": [
      "Function test",
      "Counterexample",
      "Integers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-016",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "Find the domain and range of the relation $R=\\left\\{(x,y):y=x+\\dfrac{6}{x},\\ x,y\\in\\mathbb{N},\\ x\u003c6\\right\\}$.",
    "steps": [
      "Test $x=1,2,3,4,5$ and keep only those giving a natural $y$. || $x=1$: $y=7$; $x=2$: $y=5$; $x=3$: $y=5$; $x=4$: $y=4+\\dfrac64\\notin\\mathbb{N}$; $x=5$: $y=5+\\dfrac65\\notin\\mathbb{N}$.",
      "So $R=\\{(1,7),(2,5),(3,5)\\}$. || Domain is the set of first coordinates, range the set of second coordinates."
    ],
    "answer": "$R=\\{(1,7),(2,5),(3,5)\\}$; domain $\\{1,2,3\\}$, range $\\{5,7\\}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Solved Example 4",
    "tags": [
      "Relation roster",
      "Domain and range",
      "Divisibility"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-017",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain of $f(x)=\\dfrac{1}{\\sqrt{1-\\cos x}}$.",
    "steps": [
      "Inside a square root in a denominator must be strictly positive: $1-\\cos x>0$, i.e. $\\cos x\u003c1$. || $\\cos x=1$ exactly when $x=2n\\pi$ for an integer $n$; at all other real $x$, $\\cos x\u003c1$.",
      "So exclude exactly the points $2n\\pi$, $n\\in\\mathbb{Z}$."
    ],
    "answer": "Domain $\\mathbb{R}-\\{2n\\pi:n\\in\\mathbb{Z}\\}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q17(i)",
    "tags": [
      "Domain check",
      "Trigonometric function",
      "Strict inequality"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-018",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain of $f(x)=\\dfrac{1}{\\sqrt{x+|x|}}$.",
    "steps": [
      "Need $x+|x|>0$ strictly, since it sits inside a root in a denominator. || Open the modulus by cases. If $x>0$, $|x|=x$ and $x+|x|=2x>0$: allowed.",
      "If $x=0$, $x+|x|=0$: not allowed. If $x\u003c0$, $|x|=-x$ and $x+|x|=0$: not allowed. || Only $x>0$ survives."
    ],
    "answer": "Domain $(0,\\infty)$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q17(ii)",
    "tags": [
      "Domain check",
      "Modulus function",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-019",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Hard",
    "prompt": "Find the range of $f(x)=\\dfrac{3}{2-x^2}$.",
    "steps": [
      "First the domain: $x\\ne\\pm\\sqrt2$. For the range, look at the denominator: $2-x^2\\le2$ and $2-x^2\\ne0$, so it takes values in $(-\\infty,0)\\cup(0,2]$. || Take reciprocals carefully, watching the sign.",
      "If $0\u003c2-x^2\\le2$, then $\\dfrac{3}{2-x^2}\\ge\\dfrac32$. If $2-x^2\u003c0$, then $\\dfrac{3}{2-x^2}\u003c0$. || Both parts are attained: $y\\ge\\dfrac32$ from $x^2=2-\\dfrac3y\\in[0,2)$, and $y\u003c0$ from $x^2=2-\\dfrac3y>2$."
    ],
    "answer": "Range $(-\\infty,0)\\cup\\left[\\dfrac{3}{2},\\infty\\right)$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q18(i)",
    "tags": [
      "Range",
      "Rational function",
      "Sign cases",
      "Attainment check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-020",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the range of (i) $f(x)=1-|x-2|$ and (ii) $f(x)=1+3\\cos 2x$.",
    "steps": [
      "(i) $|x-2|\\ge0$, so $1-|x-2|\\le1$. Every $y\\le1$ occurs, e.g. at $x=2+(1-y)\\ge2$ where $|x-2|=1-y$. Range $(-\\infty,1]$. || (ii) $-1\\le\\cos2x\\le1$.",
      "Multiply by $3$: $-3\\le3\\cos2x\\le3$; add $1$: $-2\\le1+3\\cos2x\\le4$. || Both endpoints occur ($\\cos2x=\\pm1$) and every value between occurs as $2x$ varies."
    ],
    "answer": "(i) Range $(-\\infty,1]$; (ii) range $[-2,4]$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q18(ii) and (iv)",
    "tags": [
      "Range",
      "Modulus function",
      "Trigonometric function"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-021",
    "chapter": "Relations and Functions",
    "topic": "Modulus function",
    "level": "Hard",
    "prompt": "Redefine $f(x)=|x-2|+|x+2|$ for $-3\\le x\\le3$ without modulus signs.",
    "steps": [
      "The modulus signs change at $x=2$ and $x=-2$, so split $[-3,3]$ at these points — Ushank's breakpoint method. || For $-3\\le x\u003c-2$: $|x-2|=-(x-2)$ and $|x+2|=-(x+2)$, so $f(x)=-2x$.",
      "For $-2\\le x\u003c2$: $|x-2|=-(x-2)$ and $|x+2|=x+2$, so $f(x)=4$. || For $2\\le x\\le3$: $|x-2|=x-2$ and $|x+2|=x+2$, so $f(x)=2x$. Check the joins: at $x=-2$ and $x=2$ both neighbouring formulas give $4$."
    ],
    "answer": "$f(x)=\\begin{cases}-2x,&-3\\le x\u003c-2\\\\4,&-2\\le x\u003c2\\\\2x,&2\\le x\\le3\\end{cases}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q19",
    "tags": [
      "Modulus function",
      "Redefining",
      "Breakpoints"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-022",
    "chapter": "Relations and Functions",
    "topic": "Functions",
    "level": "Hard",
    "prompt": "If $f(x)=\\dfrac{x-1}{x+1}$, show that (i) $f\\left(\\dfrac1x\\right)=-f(x)$ and (ii) $f\\left(-\\dfrac1x\\right)=\\dfrac{-1}{f(x)}$, stating where each identity holds.",
    "steps": [
      "(i) For $x\\ne0,-1$: $f\\left(\\dfrac1x\\right)=\\dfrac{\\frac1x-1}{\\frac1x+1}=\\dfrac{1-x}{1+x}=-\\dfrac{x-1}{x+1}=-f(x)$. || Multiply numerator and denominator by $x$ to clear the fractions.",
      "(ii) For $x\\notin\\{-1,0,1\\}$: $f\\left(-\\dfrac1x\\right)=\\dfrac{-\\frac1x-1}{-\\frac1x+1}=\\dfrac{-1-x}{-1+x}=-\\dfrac{x+1}{x-1}$. || And $\\dfrac{-1}{f(x)}=-\\dfrac{x+1}{x-1}$, so the two sides agree. The excluded points are where $f(x)$, $f(\\pm1/x)$ or $1/f(x)$ is undefined."
    ],
    "answer": "(i) holds for $x\\ne0,-1$; (ii) holds for $x\\notin\\{-1,0,1\\}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q20",
    "tags": [
      "Proving",
      "Rational function",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-023",
    "chapter": "Relations and Functions",
    "topic": "Functions",
    "level": "Hard",
    "prompt": "If $f(x)=y=\\dfrac{ax-b}{cx-a}$ (with $cx-a\\ne0$ and $a^2-bc\\ne0$), prove that $f(y)=x$.",
    "steps": [
      "Compute $ay-b$ and $cy-a$ separately, putting each over the common denominator $cx-a$. || $ay-b=\\dfrac{a(ax-b)-b(cx-a)}{cx-a}=\\dfrac{x(a^2-bc)}{cx-a}$, since $-ab+ab$ cancels.",
      "$cy-a=\\dfrac{c(ax-b)-a(cx-a)}{cx-a}=\\dfrac{a^2-bc}{cx-a}$, since $acx-acx$ cancels. || Therefore $f(y)=\\dfrac{ay-b}{cy-a}=\\dfrac{x(a^2-bc)}{a^2-bc}=x$, using $a^2-bc\\ne0$ so that $cy-a\\ne0$ and the cancellation is legal."
    ],
    "answer": "$f(y)=x$, provided $cx-a\\ne0$ and $a^2-bc\\ne0$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q23",
    "tags": [
      "Proving",
      "Rational function",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-024",
    "chapter": "Relations and Functions",
    "topic": "Greatest integer function",
    "level": "Medium",
    "prompt": "If $[x]^2-5[x]+6=0$, where $[x]$ denotes the greatest integer function, find all real $x$ satisfying the equation.",
    "steps": [
      "Treat $[x]$ as a single unknown first: let $t=[x]$. Then $t^2-5t+6=0$, i.e. $(t-2)(t-3)=0$. || So $[x]=2$ or $[x]=3$.",
      "$[x]=2$ means $2\\le x\u003c3$, and $[x]=3$ means $3\\le x\u003c4$, using Ushank's step-function intervals. || Join them: $2\\le x\u003c4$."
    ],
    "answer": "$x\\in[2,4)$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q25",
    "tags": [
      "Greatest integer function",
      "Quadratic equation",
      "Intervals"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-025",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Hard",
    "prompt": "Find the range of $f(x)=\\dfrac{1}{1-2\\cos x}$.",
    "steps": [
      "$-1\\le\\cos x\\le1$ gives $-1\\le1-2\\cos x\\le3$, and the denominator is zero when $\\cos x=\\dfrac12$, so it actually takes values in $[-1,0)\\cup(0,3]$. || Now take reciprocals, keeping the sign cases separate.",
      "Denominator in $(0,3]$ gives $f(x)\\ge\\dfrac13$; denominator in $[-1,0)$ gives $f(x)\\le-1$. || Endpoints check: $\\cos x=-1$ gives $f=\\dfrac13$ and $\\cos x=1$ gives $f=-1$, and values blow up near $\\cos x=\\dfrac12$ on both sides."
    ],
    "answer": "Range $(-\\infty,-1]\\cup\\left[\\dfrac{1}{3},\\infty\\right)$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q26",
    "tags": [
      "Range",
      "Trigonometric function",
      "Sign cases"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-026",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Hard",
    "prompt": "Find the domain of $f(x)=\\dfrac{1}{\\sqrt{[x]^2-[x]-6}}$, where $[x]$ is the greatest integer function.",
    "steps": [
      "Inside the root in the denominator must be strictly positive: $[x]^2-[x]-6>0$. || Factorise: $([x]-3)([x]+2)>0$, so $[x]\u003c-2$ or $[x]>3$.",
      "$[x]$ is an integer, so $[x]\\le-3$ or $[x]\\ge4$. || Convert back with step intervals: $[x]\\le-3$ means $x\u003c-2$, and $[x]\\ge4$ means $x\\ge4$."
    ],
    "answer": "Domain $(-\\infty,-2)\\cup[4,\\infty)$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Solved Example 10",
    "tags": [
      "Domain check",
      "Greatest integer function",
      "Sign chart"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-027",
    "chapter": "Relations and Functions",
    "topic": "Functions",
    "level": "Medium",
    "prompt": "Let $f(x)=\\sqrt{1+x^2}$. Prove that $f(xy)\\le f(x)f(y)$ for all real $x$ and $y$.",
    "steps": [
      "Both sides are non-negative, so compare their squares. || $[f(xy)]^2=1+x^2y^2$.",
      "$[f(x)f(y)]^2=(1+x^2)(1+y^2)=1+x^2y^2+x^2+y^2$. || Since $x^2+y^2\\ge0$, $[f(xy)]^2\\le[f(x)f(y)]^2$, and taking square roots of non-negative numbers preserves the inequality."
    ],
    "answer": "$f(xy)\\le f(x)f(y)$ for all real $x,y$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 2.3, Q27",
    "tags": [
      "Proving",
      "Inequality",
      "Square root"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-028",
    "chapter": "Relations and Functions",
    "topic": "Cartesian product",
    "level": "Medium",
    "prompt": "Let $A=\\{1,2\\}$, $B=\\{1,2,3,4\\}$, $C=\\{5,6\\}$ and $D=\\{5,6,7,8\\}$. Verify that (i) $A\\times(B\\cap C)=(A\\times B)\\cap(A\\times C)$ and (ii) $A\\times C$ is a subset of $B\\times D$.",
    "steps": [
      "(i) Ushank's method: compute each side separately. $B\\cap C=\\emptyset$, since $B$ and $C$ have no common element, so $A\\times(B\\cap C)=A\\times\\emptyset=\\emptyset$. || Now $A\\times B=\\{(1,1),(1,2),(1,3),(1,4),(2,1),(2,2),(2,3),(2,4)\\}$ and $A\\times C=\\{(1,5),(1,6),(2,5),(2,6)\\}$.",
      "These two products have no ordered pair in common, so $(A\\times B)\\cap(A\\times C)=\\emptyset$. || Hence both sides equal $\\emptyset$, which verifies (i).",
      "(ii) List $B\\times D$: its pairs have first coordinate in $\\{1,2,3,4\\}$ and second coordinate in $\\{5,6,7,8\\}$. || Each pair of $A\\times C$, namely $(1,5),(1,6),(2,5),(2,6)$, appears in that list, because $1,2\\in B$ and $5,6\\in D$. Hence $A\\times C\\subseteq B\\times D$."
    ],
    "answer": "(i) Both sides equal $\\emptyset$. (ii) $A\\times C\\subseteq B\\times D$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.8; NCERT Exercise 2.1, Q7 type",
    "tags": [
      "Cartesian product",
      "Verifying",
      "Intersection",
      "Subset"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-029",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "Let $A=\\{1,2,3,5\\}$ and $B=\\{4,6,9\\}$. Define a relation $R$ from $A$ to $B$ by $R=\\{(x,y):\\text{the difference between }x\\text{ and }y\\text{ is odd},\\ x\\in A,\\ y\\in B\\}$. Write $R$ in roster form.",
    "steps": [
      "Ushank's method: fix each $x$ in turn and test every $y$ in $B$. A difference is odd exactly when one number is even and the other is odd. || $x=1$ (odd): $y=4,6$ work, $y=9$ does not. $x=2$ (even): only $y=9$ works.",
      "$x=3$ (odd): $y=4,6$ work. $x=5$ (odd): $y=4,6$ work. || Collecting all the pairs gives $R$."
    ],
    "answer": "$R=\\{(1,4),(1,6),(2,9),(3,4),(3,6),(5,4),(5,6)\\}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.20",
    "tags": [
      "Relation roster",
      "Parity",
      "Systematic listing"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-030",
    "chapter": "Relations and Functions",
    "topic": "Relations",
    "level": "Medium",
    "prompt": "Given $R=\\{(x,y):x,y\\in W,\\ x^2+y^2=25\\}$, where $W$ is the set of whole numbers, find the domain and range of $R$.",
    "steps": [
      "Since $x,y\\ge0$ and $x^2\\le25$, test $x=0,1,2,3,4,5$ and check whether $25-x^2$ is a perfect square, as Ushank does on the board. || $x=0$ gives $y^2=25$, so $y=5$; $x=3$ gives $y^2=16$, so $y=4$; $x=4$ gives $y^2=9$, so $y=3$; $x=5$ gives $y=0$. The values $x=1,2$ give $y^2=24,21$, which have no whole-number $y$.",
      "So $R=\\{(0,5),(3,4),(4,3),(5,0)\\}$. || The domain is the set of first coordinates and the range is the set of second coordinates."
    ],
    "answer": "$R=\\{(0,5),(3,4),(4,3),(5,0)\\}$; domain $\\{0,3,4,5\\}$, range $\\{0,3,4,5\\}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.24",
    "tags": [
      "Relation roster",
      "Domain and range",
      "Integer solutions",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-031",
    "chapter": "Relations and Functions",
    "topic": "Functions",
    "level": "Medium",
    "prompt": "Let $f=\\{(1,1),(2,3),(0,-1),(-1,-3)\\}$ be a function from $\\mathbb{Z}$ to $\\mathbb{Z}$ defined by $f(x)=ax+b$, for some integers $a$ and $b$. Determine $a$ and $b$.",
    "steps": [
      "Use two of the given pairs to get two equations, as Ushank does. From $(1,1)$: $a+b=1$. || From $(2,3)$: $2a+b=3$.",
      "Subtract the first equation from the second: $a=2$. Then $b=1-a=-1$. || Check against the remaining pairs: $f(0)=-1$ and $f(-1)=-2-1=-3$, both as given, so the values are consistent."
    ],
    "answer": "$a=2$ and $b=-1$, i.e. $f(x)=2x-1$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.30; NCERT Miscellaneous Exercise type",
    "tags": [
      "Functions",
      "Simultaneous equations",
      "Verification"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-032",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain and range of $f(x)=\\dfrac{1}{\\sqrt{x-1}}$.",
    "steps": [
      "The quantity inside a square root in a denominator must be strictly positive: $x-1>0$, i.e. $x>1$. Ushank's sign chart gives the same: $x-1$ is negative before $1$ and positive after $1$, and $x=1$ itself is excluded. || So the domain is $(1,\\infty)$.",
      "For $x>1$, $\\sqrt{x-1}$ takes every positive value, so its reciprocal $\\dfrac{1}{\\sqrt{x-1}}$ also takes every positive value. || Check attainment: for any $y>0$, $x=1+\\dfrac{1}{y^2}>1$ gives $f(x)=y$. Hence the range is $(0,\\infty)$."
    ],
    "answer": "Domain $(1,\\infty)$; range $(0,\\infty)$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.39, domain-range list Q8",
    "tags": [
      "Domain check",
      "Range",
      "Square root",
      "Strict inequality"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-033",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain and range of $f(x)=\\sqrt{9-x^2}$.",
    "steps": [
      "Inside the root must be non-negative: $9-x^2\\ge0$, i.e. $x^2\\le9$. Ushank's sign chart for $9-x^2=(3-x)(3+x)$ is positive between $-3$ and $3$ and negative outside. || Including the endpoints, where the root is $0$, the domain is $[-3,3]$.",
      "On this domain $0\\le 9-x^2\\le9$, with the maximum $9$ at $x=0$, so $0\\le\\sqrt{9-x^2}\\le3$. || Every value in $[0,3]$ is attained: for $0\\le y\\le3$, $x=\\sqrt{9-y^2}$ lies in $[-3,3]$ and gives $f(x)=y$."
    ],
    "answer": "Domain $[-3,3]$; range $[0,3]$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.40, domain-range list Q11; NCERT Exercise 2.3, Q2(ii) type",
    "tags": [
      "Domain check",
      "Range",
      "Square root",
      "Sign chart"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-relations-and-functions-034",
    "chapter": "Relations and Functions",
    "topic": "Domain and range",
    "level": "Medium",
    "prompt": "Find the domain and range of $f(x)=\\dfrac{4-x}{x-4}$.",
    "steps": [
      "Domain first, cancellation later: the denominator is zero at $x=4$, so the domain is $\\mathbb{R}-\\{4\\}$. || For $x\\ne4$, the numerator is the negative of the denominator: $4-x=-(x-4)$.",
      "Hence $f(x)=\\dfrac{-(x-4)}{x-4}=-1$ for every $x$ in the domain. || So the only value taken is $-1$, and the range is $\\{-1\\}$."
    ],
    "answer": "Domain $\\mathbb{R}-\\{4\\}$; range $\\{-1\\}$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.41, domain-range list Q16",
    "tags": [
      "Domain check",
      "Range",
      "Cancellation trap"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-001",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — nth term",
    "level": "Medium",
    "prompt": "The $4^{\\text{th}}$ term of a G.P. is the square of its second term, and the first term is $-3$. Determine its $7^{\\text{th}}$ term.",
    "steps": [
      "Let the common ratio be $r$. Ushank Sir's move: write both given terms as $a_n=ar^{\\,n-1}$ with $a=-3$. || $a_4=ar^3$ and $a_2=ar$, so $ar^3=(ar)^2=a^2r^2$.",
      "Terms of a G.P. are non-zero, so divide by $ar^2$: $r=a=-3$.",
      "$a_7=ar^6=(-3)(-3)^6=(-3)(729)=-2187$. || Check: $a_2=9$ and $a_4=(-3)(-27)=81=9^2$. ✓"
    ],
    "answer": "$a_7=-2187$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.12; also NCERT Ex. 8.2 Q4",
    "tags": [
      "General term",
      "Equating terms"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-002",
    "chapter": "Sequences and Series",
    "topic": "Sum of a G.P. — sigma notation",
    "level": "Medium",
    "prompt": "Evaluate $\\sum_{k=1}^{11}\\left(2+3^k\\right)$.",
    "steps": [
      "Expand as Ushank Sir does and separate the constant part from the powers: $\\sum_{k=1}^{11}(2+3^k)=(2+3)+(2+3^2)+\\cdots+(2+3^{11})$ || $=22+\\left(3+3^2+\\cdots+3^{11}\\right)$.",
      "The bracket is a G.P. with $a=3$, $r=3>1$, so $S_{11}=3\\left[\\dfrac{3^{11}-1}{3-1}\\right]=\\dfrac{3}{2}\\left(3^{11}-1\\right)$.",
      "Hence the sum is $22+\\dfrac{3}{2}(177147-1)=22+265719=265741$."
    ],
    "answer": "$265741$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.17; also NCERT Ex. 8.2 Q11",
    "tags": [
      "Sigma notation",
      "GP sum",
      "Splitting a sum"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-003",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — sum of terms",
    "level": "Medium",
    "prompt": "If $f$ is a function satisfying $f(x+y)=f(x)f(y)$ for all $x,y\\in\\mathbb{N}$, such that $f(1)=3$ and $\\sum_{x=1}^{n}f(x)=120$, find the value of $n$.",
    "steps": [
      "Build the terms from the rule, as on the slide: $f(2)=f(1+1)=f(1)f(1)=9$ and $f(3)=f(2+1)=f(2)f(1)=27$. || So $f(1),f(2),f(3),\\ldots$ is $3,9,27,\\ldots$, a G.P. with $a=3$, $r=3$.",
      "Sum to $n$ terms: $3\\left[\\dfrac{3^n-1}{3-1}\\right]=120$, i.e. $\\dfrac{3^n-1}{2}=40$.",
      "$3^n-1=80$, so $3^n=81=3^4$ and $n=4$. || Check: $3+9+27+81=120$. ✓"
    ],
    "answer": "$n=4$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.18; also NCERT Miscellaneous Exercise Q1",
    "tags": [
      "Functional equation",
      "GP sum",
      "Equating powers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-004",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — three terms",
    "level": "Hard",
    "prompt": "The sum of the first three terms of a G.P. is $\\dfrac{39}{10}$ and their product is $1$. Find the common ratio and the terms.",
    "steps": [
      "Ushank Sir's note for exactly this type: when the sum and product of three G.P. terms are given, take the terms as $\\dfrac{a}{r},\\,a,\\,ar$.",
      "Product: $\\dfrac{a}{r}\\cdot a\\cdot ar=a^3=1$, so $a=1$ (real).",
      "Sum: $\\dfrac{1}{r}+1+r=\\dfrac{39}{10}$, i.e. $\\dfrac{1+r+r^2}{r}=\\dfrac{39}{10}$. || $10r^2-29r+10=0$, so $10r^2-25r-4r+10=(2r-5)(5r-2)=0$ and $r=\\dfrac{5}{2}$ or $r=\\dfrac{2}{5}$.",
      "For $r=\\dfrac{5}{2}$ the terms are $\\dfrac{2}{5},1,\\dfrac{5}{2}$; for $r=\\dfrac{2}{5}$ they are $\\dfrac{5}{2},1,\\dfrac{2}{5}$. || Check: $\\dfrac{2}{5}+1+\\dfrac{5}{2}=\\dfrac{39}{10}$ and the product is $1$. ✓"
    ],
    "answer": "$r=\\dfrac{5}{2}$ with terms $\\dfrac{2}{5},1,\\dfrac{5}{2}$, or $r=\\dfrac{2}{5}$ with terms $\\dfrac{5}{2},1,\\dfrac{2}{5}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.19; also NCERT Ex. 8.2 Q12",
    "tags": [
      "Symmetric terms",
      "Sum and product",
      "Quadratic in r"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-005",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — block sums",
    "level": "Hard",
    "prompt": "The sum of the first three terms of a G.P. is $16$ and the sum of the next three terms is $128$. Determine the first term, the common ratio and the sum to $n$ terms of the G.P.",
    "steps": [
      "$S_3=16$ and $S_6-S_3=128$, so $S_6=144$, exactly as marked on the slide.",
      "$r=1$ is impossible (the two block sums would be equal), so with first term $a$ and ratio $r\\ne1$: $a\\left[\\dfrac{r^3-1}{r-1}\\right]=16$ ...(i) and $a\\left[\\dfrac{r^6-1}{r-1}\\right]=144$ ...(ii).",
      "Divide (ii) by (i): $\\dfrac{r^6-1}{r^3-1}=9$. Since $r^6-1=(r^3-1)(r^3+1)$, this gives $r^3+1=9$, so $r^3=8$ and $r=2$.",
      "From (i), $a=\\dfrac{16(r-1)}{r^3-1}=\\dfrac{16}{7}$. || $S_n=a\\left[\\dfrac{r^n-1}{r-1}\\right]=\\dfrac{16}{7}\\left(2^n-1\\right)$. Check: $S_3=\\dfrac{16}{7}\\cdot7=16$, $S_6-S_3=\\dfrac{16}{7}(63-7)=128$. ✓"
    ],
    "answer": "$a=\\dfrac{16}{7}$, $r=2$, $S_n=\\dfrac{16}{7}\\left(2^n-1\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.21 (marked with hearts); also NCERT Ex. 8.2 Q14",
    "tags": [
      "Block sums",
      "GP sum",
      "Factorising r^6-1"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-006",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — sum of terms",
    "level": "Medium",
    "prompt": "Given a G.P. with $a=729$ and $7^{\\text{th}}$ term $64$, determine $S_7$.",
    "steps": [
      "$a_7=ar^6$, so $729r^6=64$ and $r^6=\\dfrac{64}{729}=\\left(\\dfrac{2}{3}\\right)^6$. || Hence $r=\\dfrac{2}{3}$ or $r=-\\dfrac{2}{3}$; the slide leaves this as homework, and both signs must be kept.",
      "If $r=\\dfrac{2}{3}$: $S_7=729\\left[\\dfrac{1-(2/3)^7}{1-2/3}\\right]=2187\\left(1-\\dfrac{128}{2187}\\right)=2059$.",
      "If $r=-\\dfrac{2}{3}$: $S_7=729\\left[\\dfrac{1-(-2/3)^7}{1+2/3}\\right]=\\dfrac{3}{5}\\cdot\\dfrac{2187+128}{3}=463$. || Direct addition of $729,-486,324,-216,144,-96,64$ also gives $463$. ✓"
    ],
    "answer": "$S_7=2059$ if $r=\\dfrac{2}{3}$; $S_7=463$ if $r=-\\dfrac{2}{3}$ (NCERT's printed answer $2059$ keeps only the positive ratio)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.22 (homework); also NCERT Ex. 8.2 Q15",
    "tags": [
      "General term",
      "GP sum",
      "Sign cases"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-007",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — proving",
    "level": "Medium",
    "prompt": "If the $4^{\\text{th}}$, $10^{\\text{th}}$ and $16^{\\text{th}}$ terms of a G.P. are $x$, $y$ and $z$ respectively, prove that $x$, $y$, $z$ are in G.P.",
    "steps": [
      "Write each term with $a_n=ar^{\\,n-1}$: $x=ar^3$, $y=ar^9$, $z=ar^{15}$.",
      "To show $x,y,z$ are in G.P., Ushank Sir compares the two ratios: $\\dfrac{y}{x}=\\dfrac{ar^9}{ar^3}=r^6$ and $\\dfrac{z}{y}=\\dfrac{ar^{15}}{ar^9}=r^6$.",
      "The ratios are equal, so $x,y,z$ are in G.P. with common ratio $r^6$."
    ],
    "answer": "$x,y,z$ are in G.P. with common ratio $r^6$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.23; also NCERT Ex. 8.2 Q17",
    "tags": [
      "Proving",
      "Equal ratios",
      "General term"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-008",
    "chapter": "Sequences and Series",
    "topic": "Special series — repeated digits",
    "level": "Hard",
    "prompt": "Find the sum to $n$ terms of the sequence $8, 88, 888, 8888, \\ldots$",
    "steps": [
      "$S_n=8+88+888+\\cdots$ to $n$ terms. Take out $8$, then multiply and divide by $9$ to make $9,99,999,\\ldots$ as on the slide: || $S_n=8\\left[1+11+111+\\cdots\\right]=\\dfrac{8}{9}\\left[9+99+999+\\cdots\\right]$.",
      "Write each term as a power of $10$ minus $1$: $S_n=\\dfrac{8}{9}\\left[(10-1)+(10^2-1)+\\cdots+(10^n-1)\\right]$ || $=\\dfrac{8}{9}\\left[\\left(10+10^2+\\cdots+10^n\\right)-n\\right]$.",
      "The bracket is a G.P. with $a=10$, $r=10$: $10\\left[\\dfrac{10^n-1}{10-1}\\right]$. || So $S_n=\\dfrac{8}{9}\\left[\\dfrac{10(10^n-1)}{9}-n\\right]=\\dfrac{8}{81}\\left(10^{\\,n+1}-10-9n\\right)$. Check $n=2$: $\\dfrac{8}{81}(1000-10-18)=96=8+88$. ✓"
    ],
    "answer": "$S_n=\\dfrac{8}{81}\\left(10^{\\,n+1}-10-9n\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.24; also NCERT Ex. 8.2 Q18",
    "tags": [
      "Repeated digits",
      "GP sum",
      "Powers of 10"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-009",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — proving",
    "level": "Medium",
    "prompt": "Show that the products of the corresponding terms of the sequences $a, ar, ar^2, \\ldots, ar^{\\,n-1}$ and $A, AR, AR^2, \\ldots, AR^{\\,n-1}$ form a G.P., and find the common ratio.",
    "steps": [
      "Multiply corresponding terms: $aA,\\ aArR,\\ aAr^2R^2,\\ \\ldots,\\ aAr^{\\,n-1}R^{\\,n-1}$.",
      "First ratio: $\\dfrac{aArR}{aA}=rR$. Second ratio: $\\dfrac{aAr^2R^2}{aArR}=rR$. || In general each term is $rR$ times the previous one, since the $k^{\\text{th}}$ product is $aA(rR)^{k-1}$.",
      "Hence the products form a G.P. with common ratio $rR$."
    ],
    "answer": "The products form a G.P. with common ratio $rR$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.26; also NCERT Ex. 8.2 Q20",
    "tags": [
      "Proving",
      "Corresponding products",
      "Equal ratios"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-010",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — four terms",
    "level": "Hard",
    "prompt": "Find four numbers forming a geometric progression in which the third term is greater than the first term by $9$, and the second term is greater than the fourth by $18$.",
    "steps": [
      "Let the numbers be $a, ar, ar^2, ar^3$. Then $a_3=a_1+9$ gives $ar^2-a=9$, i.e. $a(r^2-1)=9$ ...(i).",
      "And $a_2=a_4+18$ gives $ar-ar^3=18$, i.e. $a(r-r^3)=18$ ...(ii), or $-ar(r^2-1)=18$.",
      "Divide (ii) by (i) — note $r^2-1\\ne0$ since the right side of (i) is $9\\ne0$: $-r=\\dfrac{18}{9}=2$, so $r=-2$.",
      "From (i), $a=\\dfrac{9}{r^2-1}=\\dfrac{9}{3}=3$. || The numbers are $3,-6,12,-24$. Check: $12-3=9$ and $-6-(-24)=18$. ✓"
    ],
    "answer": "$3,\\ -6,\\ 12,\\ -24$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.27; also NCERT Ex. 8.2 Q21",
    "tags": [
      "Four terms",
      "Dividing equations",
      "Sign of r"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-011",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — product of terms",
    "level": "Hard",
    "prompt": "If the first and the $n^{\\text{th}}$ term of a G.P. are $a$ and $b$ respectively, and if $P$ is the product of $n$ terms, prove that $P^2=(ab)^n$.",
    "steps": [
      "With common ratio $r$, $b=ar^{\\,n-1}$ and $P=a\\cdot ar\\cdot ar^2\\cdots ar^{\\,n-1}$.",
      "Collect powers: $P=a^n r^{\\,0+1+2+\\cdots+(n-1)}=a^n r^{\\,n(n-1)/2}$, using $0+1+\\cdots+(n-1)=\\dfrac{n(n-1)}{2}$.",
      "Square: $P^2=a^{2n}r^{\\,n(n-1)}=\\left(a^2r^{\\,n-1}\\right)^n=\\left[a\\cdot ar^{\\,n-1}\\right]^n=(ab)^n$."
    ],
    "answer": "$P^2=(ab)^n$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.28; also NCERT Ex. 8.2 Q23",
    "tags": [
      "Proving",
      "Product of terms",
      "Sum of exponents"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-012",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — block sums",
    "level": "Hard",
    "prompt": "Show that the ratio of the sum of the first $n$ terms of a G.P. to the sum of the terms from the $(n+1)^{\\text{th}}$ to the $(2n)^{\\text{th}}$ term is $\\dfrac{1}{r^n}$, where $r$ is the common ratio and the denominator sum is non-zero.",
    "steps": [
      "The required ratio is $\\dfrac{S_n}{S_{2n}-S_n}$, as marked on the slide. Take $r\\ne1$ first (if $r=1$ both sums equal $na$ and the ratio is $1=\\dfrac{1}{1^n}$).",
      "$S_n=a\\left[\\dfrac{r^n-1}{r-1}\\right]$ and $S_{2n}-S_n=a\\left[\\dfrac{r^{2n}-1}{r-1}\\right]-a\\left[\\dfrac{r^n-1}{r-1}\\right]=\\dfrac{a\\left(r^{2n}-r^n\\right)}{r-1}=\\dfrac{ar^n(r^n-1)}{r-1}$.",
      "Hence $\\dfrac{S_n}{S_{2n}-S_n}=\\dfrac{r^n-1}{r^n(r^n-1)}=\\dfrac{1}{r^n}$, provided $r^n\\ne1$ so that neither sum is zero."
    ],
    "answer": "The ratio is $\\dfrac{1}{r^n}$ (provided $r^n\\ne1$, so the denominator sum is non-zero; for $r=1$ the ratio is $1$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.29; also NCERT Ex. 8.2 Q24",
    "tags": [
      "Proving",
      "Block sums",
      "GP sum"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-013",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — proving",
    "level": "Hard",
    "prompt": "If $a, b, c$ and $d$ are in G.P., show that $\\left(a^2+b^2+c^2\\right)\\left(b^2+c^2+d^2\\right)=(ab+bc+cd)^2$.",
    "steps": [
      "Write $b=ar$, $c=ar^2$, $d=ar^3$ with common ratio $r$, and work out the two sides separately as on the slide.",
      "LHS $=\\left(a^2+a^2r^2+a^2r^4\\right)\\left(a^2r^2+a^2r^4+a^2r^6\\right)=a^2\\left(1+r^2+r^4\\right)\\cdot a^2r^2\\left(1+r^2+r^4\\right)$ || $=a^4r^2\\left(1+r^2+r^4\\right)^2$.",
      "RHS $=\\left(a\\cdot ar+ar\\cdot ar^2+ar^2\\cdot ar^3\\right)^2=\\left(a^2r+a^2r^3+a^2r^5\\right)^2=\\left[a^2r\\left(1+r^2+r^4\\right)\\right]^2$ || $=a^4r^2\\left(1+r^2+r^4\\right)^2=$ LHS."
    ],
    "answer": "$\\left(a^2+b^2+c^2\\right)\\left(b^2+c^2+d^2\\right)=(ab+bc+cd)^2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.30; also NCERT Ex. 8.2 Q25",
    "tags": [
      "Proving",
      "Factorising",
      "LHS RHS"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-014",
    "chapter": "Sequences and Series",
    "topic": "Geometric mean",
    "level": "Hard",
    "prompt": "Find the value of $n$ so that $\\dfrac{a^{\\,n+1}+b^{\\,n+1}}{a^n+b^n}$ may be the geometric mean between $a$ and $b$ (take $a,b>0$, $a\\ne b$).",
    "steps": [
      "The geometric mean of $a$ and $b$ is $\\sqrt{ab}=a^{1/2}b^{1/2}$, so $\\dfrac{a^{n+1}+b^{n+1}}{a^n+b^n}=a^{1/2}b^{1/2}$.",
      "Cross-multiply and bring like terms together: $a^{n+1}+b^{n+1}=a^{n+1/2}b^{1/2}+b^{n+1/2}a^{1/2}$ || $a^{n+1}-a^{n+1/2}b^{1/2}=b^{n+1/2}a^{1/2}-b^{n+1}$.",
      "Factorise both sides: $a^{n+1/2}\\left(a^{1/2}-b^{1/2}\\right)=b^{n+1/2}\\left(a^{1/2}-b^{1/2}\\right)$. Since $a\\ne b$, cancel $\\left(a^{1/2}-b^{1/2}\\right)$: $a^{n+1/2}=b^{n+1/2}$.",
      "So $\\left(\\dfrac{a}{b}\\right)^{n+1/2}=1=\\left(\\dfrac{a}{b}\\right)^0$, and since $\\dfrac{a}{b}\\ne1$, $n+\\dfrac{1}{2}=0$."
    ],
    "answer": "$n=-\\dfrac{1}{2}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.32; also NCERT Ex. 8.2 Q27",
    "tags": [
      "Geometric mean",
      "Factorising",
      "Equating powers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-015",
    "chapter": "Sequences and Series",
    "topic": "Arithmetic and geometric means",
    "level": "Hard",
    "prompt": "If $A$ and $G$ are the A.M. and G.M. respectively between two positive numbers, prove that the numbers are $A\\pm\\sqrt{(A+G)(A-G)}$.",
    "steps": [
      "Let the numbers be $a$ and $b$. Then $A=\\dfrac{a+b}{2}$, so $a+b=2A$ ...(i), and $G=\\sqrt{ab}$, so $ab=G^2$ ...(ii).",
      "Ushank Sir's route: $a$ and $b$ are roots of $x^2-(\\text{sum})x+\\text{product}=0$, i.e. $x^2-2Ax+G^2=0$.",
      "Discriminant $D=(-2A)^2-4G^2=4A^2-4G^2$, so $x=\\dfrac{2A\\pm\\sqrt{4A^2-4G^2}}{2}=A\\pm\\sqrt{A^2-G^2}$.",
      "Since $A^2-G^2=(A+G)(A-G)$, the numbers are $A\\pm\\sqrt{(A+G)(A-G)}$. || This needs $A\\ge G$, which holds for positive numbers."
    ],
    "answer": "The numbers are $A\\pm\\sqrt{(A+G)(A-G)}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.34; also NCERT Ex. 8.2 Q29",
    "tags": [
      "AM GM",
      "Quadratic equation",
      "Sum and product of roots"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-016",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — common ratio",
    "level": "Medium",
    "prompt": "The first term of a G.P. is $1$. The sum of the third term and the fifth term is $90$. Find the common ratio of the G.P.",
    "steps": [
      "With $a=1$, $a_3+a_5=90$ gives $r^2+r^4=90$.",
      "Let $r^2=y$ as on the slide: $y^2+y-90=0$, i.e. $y^2+10y-9y-90=(y+10)(y-9)=0$, so $y=9$ or $y=-10$.",
      "$r^2=-10$ is impossible for real $r$, so $r^2=9$ and $r=\\pm3$. || Check: $a_3=9$, $a_5=81$, sum $90$ for both signs. ✓"
    ],
    "answer": "$r=3$ or $r=-3$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.36; also NCERT Miscellaneous Exercise Q3",
    "tags": [
      "Substitution",
      "Rejected root",
      "Sign cases"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-017",
    "chapter": "Sequences and Series",
    "topic": "Mixed A.P. and G.P.",
    "level": "Hard",
    "prompt": "The sum of three numbers in G.P. is $56$. If we subtract $1$, $7$, $21$ from these numbers in that order, we obtain an arithmetic progression. Find the numbers.",
    "steps": [
      "Let the numbers be $a, ar, ar^2$. Then $a+ar+ar^2=56$, i.e. $a\\left(1+r+r^2\\right)=56$ ...(i).",
      "$a-1,\\ ar-7,\\ ar^2-21$ are in A.P., so twice the middle term equals the sum of the other two: $2(ar-7)=(a-1)+(ar^2-21)$. || This simplifies to $8=a\\left(r^2-2r+1\\right)=a(r-1)^2$ ...(ii), as far as the slide takes it.",
      "Divide (i) by (ii): $\\dfrac{1+r+r^2}{(r-1)^2}=7$, so $1+r+r^2=7r^2-14r+7$, i.e. $6r^2-15r+6=0$ or $2r^2-5r+2=0$. || $(2r-1)(r-2)=0$, so $r=2$ or $r=\\dfrac{1}{2}$.",
      "If $r=2$, (ii) gives $a=8$: numbers $8,16,32$. If $r=\\dfrac{1}{2}$, (ii) gives $a=32$: numbers $32,16,8$. || Check: $7,9,11$ and $31,9,-13$ are both A.P.s. ✓"
    ],
    "answer": "$8,16,32$ or $32,16,8$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.37 (left as homework after equation (ii)); also NCERT Miscellaneous Exercise Q4",
    "tags": [
      "Mixed AP GP",
      "Dividing equations",
      "Two cases"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-018",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — proving",
    "level": "Hard",
    "prompt": "If $\\dfrac{a+bx}{a-bx}=\\dfrac{b+cx}{b-cx}=\\dfrac{c+dx}{c-dx}$ ($x\\ne0$), show that $a$, $b$, $c$ and $d$ are in G.P.",
    "steps": [
      "Take the first two fractions and apply componendo and dividendo (C and D), Ushank Sir's method here: || $\\dfrac{(a+bx)+(a-bx)}{(a+bx)-(a-bx)}=\\dfrac{(b+cx)+(b-cx)}{(b+cx)-(b-cx)}$, i.e. $\\dfrac{2a}{2bx}=\\dfrac{2b}{2cx}$.",
      "So $\\dfrac{a}{b}=\\dfrac{b}{c}$, which says $a,b,c$ are in G.P. (Here $b,c\\ne0$: the given fractions are defined, and $b=0$ would make the first fraction $1$ and the second $-1$ or undefined; similarly for $c$.)",
      "Repeat with the last two fractions: $\\dfrac{b}{c}=\\dfrac{c}{d}$, so $b,c,d$ are in G.P. with the same ratio $\\dfrac{b}{c}$.",
      "Hence $\\dfrac{b}{a}=\\dfrac{c}{b}=\\dfrac{d}{c}$, so $a,b,c,d$ are in G.P."
    ],
    "answer": "$a,b,c,d$ are in G.P.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.38; also NCERT Miscellaneous Exercise Q6",
    "tags": [
      "Proving",
      "Componendo and dividendo",
      "Equal ratios"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-019",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — sum, product, reciprocals",
    "level": "Hard",
    "prompt": "Let $S$ be the sum, $P$ the product and $R$ the sum of reciprocals of $n$ terms in a G.P. Prove that $P^2R^n=S^n$.",
    "steps": [
      "With first term $a$ and ratio $r\\ne1$: $S=a\\left[\\dfrac{r^n-1}{r-1}\\right]$ and $P=a\\cdot ar\\cdots ar^{\\,n-1}=a^n r^{\\,n(n-1)/2}$, as written on the slide.",
      "The reciprocals $\\dfrac{1}{a},\\dfrac{1}{ar},\\dfrac{1}{ar^2},\\ldots$ form a G.P. with ratio $\\dfrac{1}{r}$, so $R=\\dfrac{1}{a}\\left[\\dfrac{1-(1/r)^n}{1-1/r}\\right]=\\dfrac{r^n-1}{ar^{\\,n-1}(r-1)}$. || Comparing with $S$ gives $R=\\dfrac{S}{a^2r^{\\,n-1}}$.",
      "Then $P^2R^n=\\left(a^{2n}r^{\\,n(n-1)}\\right)\\cdot\\dfrac{S^n}{\\left(a^2r^{\\,n-1}\\right)^n}=S^n$, since $\\left(a^2r^{\\,n-1}\\right)^n=a^{2n}r^{\\,n(n-1)}$.",
      "If $r=1$: $S=na$, $P=a^n$, $R=\\dfrac{n}{a}$, and $P^2R^n=a^{2n}\\cdot\\dfrac{n^n}{a^n}=n^na^n=S^n$ as well."
    ],
    "answer": "$P^2R^n=S^n$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.39 (marked 'Try'); also NCERT Miscellaneous Exercise Q7",
    "tags": [
      "Proving",
      "Product of terms",
      "Reciprocals GP"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-020",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression and quadratic roots",
    "level": "Hard",
    "prompt": "If $a$ and $b$ are the roots of $x^2-3x+p=0$ and $c$, $d$ are the roots of $x^2-12x+q=0$, where $a,b,c,d$ form a G.P., prove that $(q+p):(q-p)=17:15$.",
    "steps": [
      "Write the G.P. as $a, ar, ar^2, ar^3$ for its first term (call it $a$) and ratio $r$, so the four roots are $a, ar, ar^2, ar^3$.",
      "Sum of roots: $a+ar=3$ ...(i) and $ar^2+ar^3=12$ ...(ii). Dividing (ii) by (i): $r^2=4$, so $r=2$ or $r=-2$. || The slide keeps only $r=2$; both signs work below.",
      "Product of roots: $p=a\\cdot ar=a^2r$ and $q=ar^2\\cdot ar^3=a^2r^5=pr^4=16p$, since $r^4=16$ for either sign.",
      "Hence $\\dfrac{q+p}{q-p}=\\dfrac{16p+p}{16p-p}=\\dfrac{17}{15}$ (here $p\\ne0$ as G.P. terms are non-zero), i.e. $(q+p):(q-p)=17:15$."
    ],
    "answer": "$(q+p):(q-p)=17:15$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.40; also NCERT Miscellaneous Exercise Q9",
    "tags": [
      "Quadratic roots",
      "Sum and product of roots",
      "Sign cases"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-021",
    "chapter": "Sequences and Series",
    "topic": "Arithmetic and geometric means",
    "level": "Hard",
    "prompt": "The ratio of the A.M. and G.M. of two positive numbers $a$ and $b$ is $m:n$ (with $m\\ge n>0$, since A.M. $\\ge$ G.M.). Show that $a:b$ is $\\left(m+\\sqrt{m^2-n^2}\\right):\\left(m-\\sqrt{m^2-n^2}\\right)$.",
    "steps": [
      "$\\dfrac{(a+b)/2}{\\sqrt{ab}}=\\dfrac{m}{n}$, so $\\dfrac{a+b}{2\\sqrt{ab}}=\\dfrac{m}{n}$, as set up on the slide. Take $a>b$, so $m>n$ since A.M. $\\ge$ G.M.",
      "Componendo and dividendo: $\\dfrac{a+b+2\\sqrt{ab}}{a+b-2\\sqrt{ab}}=\\dfrac{m+n}{m-n}$, i.e. $\\dfrac{\\left(\\sqrt{a}+\\sqrt{b}\\right)^2}{\\left(\\sqrt{a}-\\sqrt{b}\\right)^2}=\\dfrac{m+n}{m-n}$.",
      "Take square roots, then C and D again: $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\dfrac{\\sqrt{m+n}+\\sqrt{m-n}}{\\sqrt{m+n}-\\sqrt{m-n}}$.",
      "Square and rationalise: $\\dfrac{a}{b}=\\dfrac{\\left(\\sqrt{m+n}+\\sqrt{m-n}\\right)^2}{\\left(\\sqrt{m+n}-\\sqrt{m-n}\\right)^2}=\\dfrac{2m+2\\sqrt{m^2-n^2}}{2m-2\\sqrt{m^2-n^2}}=\\dfrac{m+\\sqrt{m^2-n^2}}{m-\\sqrt{m^2-n^2}}$."
    ],
    "answer": "$a:b=\\left(m+\\sqrt{m^2-n^2}\\right):\\left(m-\\sqrt{m^2-n^2}\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.41 (homework); also NCERT Miscellaneous Exercise Q10",
    "tags": [
      "AM GM",
      "Componendo and dividendo",
      "Rationalising"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-022",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — finding the G.P.",
    "level": "Medium",
    "prompt": "Find a G.P. for which the sum of the first two terms is $-4$ and the fifth term is $4$ times the third term.",
    "steps": [
      "Let the G.P. have first term $a$ and ratio $r$. The fifth-term condition: $ar^4=4ar^2$, and $a\\ne0$, so $r^2=4$ and $r=\\pm2$.",
      "The sum condition: $a+ar=-4$, i.e. $a(1+r)=-4$.",
      "If $r=2$: $3a=-4$, so $a=-\\dfrac{4}{3}$ and the G.P. is $-\\dfrac{4}{3},-\\dfrac{8}{3},-\\dfrac{16}{3},\\ldots$ || If $r=-2$: $-a=-4$, so $a=4$ and the G.P. is $4,-8,16,-32,\\ldots$",
      "Check: $4+(-8)=-4$ and fifth term $64=4\\times16$; $-\\dfrac{4}{3}-\\dfrac{8}{3}=-4$ and fifth term $-\\dfrac{64}{3}=4\\times\\left(-\\dfrac{16}{3}\\right)$. ✓"
    ],
    "answer": "$4,-8,16,-32,\\ldots$ or $-\\dfrac{4}{3},-\\dfrac{8}{3},-\\dfrac{16}{3},\\ldots$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 8.2 Q16 (not on Ushank slides)",
    "tags": [
      "General term",
      "Sign cases",
      "Two cases"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-023",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — proving",
    "level": "Hard",
    "prompt": "If the $p^{\\text{th}}$, $q^{\\text{th}}$ and $r^{\\text{th}}$ terms of a G.P. are $a$, $b$ and $c$ respectively, prove that $a^{\\,q-r}b^{\\,r-p}c^{\\,p-q}=1$.",
    "steps": [
      "Let the G.P. have first term $A$ and common ratio $R$. Then $a=AR^{\\,p-1}$, $b=AR^{\\,q-1}$, $c=AR^{\\,r-1}$.",
      "Substitute: $a^{q-r}b^{r-p}c^{p-q}=A^{(q-r)+(r-p)+(p-q)}\\cdot R^{(p-1)(q-r)+(q-1)(r-p)+(r-1)(p-q)}$.",
      "The exponent of $A$ is $0$. The exponent of $R$ is $\\left[p(q-r)+q(r-p)+r(p-q)\\right]-\\left[(q-r)+(r-p)+(p-q)\\right]=0-0=0$, since $pq-pr+qr-pq+pr-qr=0$.",
      "So the expression equals $A^0R^0=1$. (All exponents are integers, so no root-sign issue arises.)"
    ],
    "answer": "$a^{\\,q-r}b^{\\,r-p}c^{\\,p-q}=1$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 8.2 Q22 (not on Ushank slides)",
    "tags": [
      "Proving",
      "Exponents",
      "General term"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-024",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — odd-place terms",
    "level": "Hard",
    "prompt": "A G.P. consists of an even number of terms. If the sum of all the terms is $5$ times the sum of the terms occupying odd places, find its common ratio.",
    "steps": [
      "Let there be $2n$ terms with first term $a$ and ratio $r$. Sum of all terms: $S=a\\left[\\dfrac{r^{2n}-1}{r-1}\\right]$ for $r\\ne1$.",
      "The odd-place terms $a, ar^2, ar^4, \\ldots$ are themselves a G.P. with ratio $r^2$ and $n$ terms, so their sum is $a\\left[\\dfrac{r^{2n}-1}{r^2-1}\\right]$.",
      "Given $S$ is $5$ times the odd-place sum: $\\dfrac{1}{r-1}=\\dfrac{5}{r^2-1}=\\dfrac{5}{(r-1)(r+1)}$, after cancelling $a\\left(r^{2n}-1\\right)$ — valid since $r^{2n}=1$ would give $r=\\pm1$, and neither $r=1$ (ratio of sums $2$) nor $r=-1$ (total sum $0$) satisfies the condition.",
      "Hence $r+1=5$ and $r=4$. || Check with $n=2$, $a=1$: $1+4+16+64=85=5(1+16)$. ✓"
    ],
    "answer": "$r=4$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q5 (not on Ushank slides)",
    "tags": [
      "Block sums",
      "Odd places",
      "GP sum"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-025",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — proving",
    "level": "Hard",
    "prompt": "If the $p^{\\text{th}}$ and $q^{\\text{th}}$ terms of a G.P. are $q$ and $p$ respectively, show that its $(p+q)^{\\text{th}}$ term is $\\left(\\dfrac{q^p}{p^q}\\right)^{\\frac{1}{p-q}}$ (take $p\\ne q$ and a positive common ratio; without that sign condition a negative ratio can give the negative of this value).",
    "steps": [
      "With first term $a$ and ratio $R$: $aR^{\\,p-1}=q$ ...(i) and $aR^{\\,q-1}=p$ ...(ii).",
      "Divide (i) by (ii): $R^{\\,p-q}=\\dfrac{q}{p}$, so $R=\\left(\\dfrac{q}{p}\\right)^{\\frac{1}{p-q}}$ by the stated positive-ratio condition. (Positive given terms alone do not force this sign: e.g. $p=1,q=3$ also allows $R=-1/\\sqrt3$.)",
      "Write the $(p+q)^{\\text{th}}$ term using (i) instead of finding $a$: $aR^{\\,p+q-1}=\\left(aR^{\\,p-1}\\right)R^q=q\\left(\\dfrac{q}{p}\\right)^{\\frac{q}{p-q}}$.",
      "Bring $q$ inside the power as $q^{\\frac{p-q}{p-q}}$: $=\\left[q^{p-q}\\cdot\\dfrac{q^q}{p^q}\\right]^{\\frac{1}{p-q}}=\\left(\\dfrac{q^p}{p^q}\\right)^{\\frac{1}{p-q}}$."
    ],
    "answer": "$(p+q)^{\\text{th}}$ term $=\\left(\\dfrac{q^p}{p^q}\\right)^{\\frac{1}{p-q}}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 9.3, Short Answer Q4",
    "tags": [
      "Proving",
      "General term",
      "Dividing equations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-026",
    "chapter": "Sequences and Series",
    "topic": "Telescoping series",
    "level": "Hard",
    "prompt": "If $a_1,a_2,\\ldots,a_n$ are in A.P. with $a_i>0$ for all $i$, show that $\\dfrac{1}{\\sqrt{a_1}+\\sqrt{a_2}}+\\dfrac{1}{\\sqrt{a_2}+\\sqrt{a_3}}+\\cdots+\\dfrac{1}{\\sqrt{a_{n-1}}+\\sqrt{a_n}}=\\dfrac{n-1}{\\sqrt{a_1}+\\sqrt{a_n}}$.",
    "steps": [
      "Let $d$ be the common difference, $d\\ne0$ (if $d=0$ both sides equal $\\dfrac{n-1}{2\\sqrt{a_1}}$). Rationalise the general term: || $\\dfrac{1}{\\sqrt{a_k}+\\sqrt{a_{k+1}}}=\\dfrac{\\sqrt{a_{k+1}}-\\sqrt{a_k}}{a_{k+1}-a_k}=\\dfrac{\\sqrt{a_{k+1}}-\\sqrt{a_k}}{d}$.",
      "Add for $k=1$ to $n-1$; the middle terms cancel in pairs (telescoping): LHS $=\\dfrac{1}{d}\\left(\\sqrt{a_n}-\\sqrt{a_1}\\right)$.",
      "Now $a_n-a_1=(n-1)d$, i.e. $\\left(\\sqrt{a_n}-\\sqrt{a_1}\\right)\\left(\\sqrt{a_n}+\\sqrt{a_1}\\right)=(n-1)d$.",
      "Hence $\\dfrac{\\sqrt{a_n}-\\sqrt{a_1}}{d}=\\dfrac{n-1}{\\sqrt{a_n}+\\sqrt{a_1}}$, which is the right side."
    ],
    "answer": "$\\sum_{k=1}^{n-1}\\dfrac{1}{\\sqrt{a_k}+\\sqrt{a_{k+1}}}=\\dfrac{n-1}{\\sqrt{a_1}+\\sqrt{a_n}}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 9.3, Short Answer Q10",
    "tags": [
      "Telescoping",
      "Rationalising",
      "AP"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-027",
    "chapter": "Sequences and Series",
    "topic": "Arithmetic progression — block sums",
    "level": "Hard",
    "prompt": "If the sum of $p$ terms of an A.P. is $q$ and the sum of $q$ terms is $p$, show that the sum of $p+q$ terms is $-(p+q)$. Also find the sum of the first $p-q$ terms, where $p>q$.",
    "steps": [
      "With first term $a$ and difference $d$: $S_p=q$ gives $2a+(p-1)d=\\dfrac{2q}{p}$ ...(i), and $S_q=p$ gives $2a+(q-1)d=\\dfrac{2p}{q}$ ...(ii).",
      "Subtract (ii) from (i): $(p-q)d=\\dfrac{2q}{p}-\\dfrac{2p}{q}=\\dfrac{-2(p-q)(p+q)}{pq}$, so $d=\\dfrac{-2(p+q)}{pq}$ (using $p\\ne q$).",
      "$S_{p+q}=\\dfrac{p+q}{2}\\left[2a+(p-1)d+qd\\right]$. By (i) and the value of $d$, the bracket is $\\dfrac{2q}{p}-\\dfrac{2(p+q)}{p}=-2$. || So $S_{p+q}=-(p+q)$.",
      "Similarly $S_{p-q}=\\dfrac{p-q}{2}\\left[2a+(p-1)d-qd\\right]=\\dfrac{p-q}{2}\\left[\\dfrac{2q}{p}+\\dfrac{2(p+q)}{p}\\right]=\\dfrac{(p-q)(p+2q)}{p}$. || Check $p=2,q=1$: A.P. is $2,-1,-4,\\ldots$; $S_3=-3=-(2+1)$ and $S_1=2=\\dfrac{(1)(4)}{2}$. ✓"
    ],
    "answer": "$S_{p+q}=-(p+q)$ and $S_{p-q}=\\dfrac{(p-q)(p+2q)}{p}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 9.3, Long Answer Q15",
    "tags": [
      "AP sum",
      "Block sums",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-028",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — three terms",
    "level": "Medium",
    "prompt": "The lengths of three unequal edges of a rectangular solid block are in G.P. If the volume of the block is $216\\text{ cm}^3$ and the total surface area is $252\\text{ cm}^2$, find the length of the longest edge.",
    "steps": [
      "Take the edges as $\\dfrac{a}{r},\\,a,\\,ar$ — Ushank Sir's symmetric form for three G.P. terms, so the product collapses.",
      "Volume: $\\dfrac{a}{r}\\cdot a\\cdot ar=a^3=216$, so $a=6$.",
      "Surface area: $2\\left(\\dfrac{a^2}{r}+a^2+a^2r\\right)=252$. With $a=6$: $72\\left(\\dfrac{1}{r}+1+r\\right)=252$, so $\\dfrac{1+r+r^2}{r}=\\dfrac{7}{2}$, i.e. $2r^2-5r+2=0$. || $(2r-1)(r-2)=0$, so $r=2$ or $r=\\dfrac{1}{2}$.",
      "Either way the edges are $3,6,12$ cm. Check: $3\\times6\\times12=216$ and $2(18+36+72)=252$. ✓"
    ],
    "answer": "Longest edge $=12\\text{ cm}$ (edges $3,6,12$ cm)",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 9.3, Objective Q26 (asked without options)",
    "tags": [
      "Symmetric terms",
      "Volume and surface area",
      "Quadratic in r"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-029",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — which term",
    "level": "Medium",
    "prompt": "Which term of the sequence $2,\\ 2\\sqrt{2},\\ 4,\\ \\ldots$ is $128$?",
    "steps": [
      "Here $a=2$ and $r=\\dfrac{a_2}{a_1}=\\dfrac{2\\sqrt{2}}{2}=\\sqrt{2}$. Let $128$ be the $n^{\\text{th}}$ term.",
      "$ar^{\\,n-1}=128$, so $2\\left(\\sqrt{2}\\right)^{n-1}=128$ and $\\left(\\sqrt{2}\\right)^{n-1}=64=2^6$.",
      "Write $\\left(\\sqrt{2}\\right)^{n-1}=2^{(n-1)/2}$, so $\\dfrac{n-1}{2}=6$, $n-1=12$ and $n=13$. || $n$ is a natural number, as it must be."
    ],
    "answer": "The $13^{\\text{th}}$ term",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.13; also NCERT Ex. 8.2 Q5(a)",
    "tags": [
      "Which term",
      "Equating powers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-030",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — which term",
    "level": "Medium",
    "prompt": "Which term of the sequence $\\sqrt{3},\\ 3,\\ 3\\sqrt{3},\\ \\ldots$ is $729$?",
    "steps": [
      "Here $a=\\sqrt{3}$ and $r=\\dfrac{3}{\\sqrt{3}}=\\sqrt{3}$. Let $729$ be the $n^{\\text{th}}$ term.",
      "$ar^{\\,n-1}=729$, so $\\sqrt{3}\\left(\\sqrt{3}\\right)^{n-1}=729$, i.e. $\\left(\\sqrt{3}\\right)^n=3^6$.",
      "Write $\\left(\\sqrt{3}\\right)^n=3^{n/2}$, so $\\dfrac{n}{2}=6$ and $n=12$."
    ],
    "answer": "The $12^{\\text{th}}$ term",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.13; also NCERT Ex. 8.2 Q5(b)",
    "tags": [
      "Which term",
      "Equating powers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-031",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — corresponding products",
    "level": "Medium",
    "prompt": "Find the sum of the products of the corresponding terms of the sequences $2,\\ 4,\\ 8,\\ 16,\\ 32$ and $128,\\ 32,\\ 8,\\ 2,\\ \\dfrac{1}{2}$.",
    "steps": [
      "Multiply corresponding terms: $2(128),\\ 4(32),\\ 8(8),\\ 16(2),\\ 32\\left(\\dfrac{1}{2}\\right)$, i.e. $256,\\ 128,\\ 64,\\ 32,\\ 16$.",
      "This is a G.P. with $a=256$ and $r=\\dfrac{128}{256}=\\dfrac{1}{2}\u003c1$, with $5$ terms.",
      "$S_5=256\\left[\\dfrac{1-\\left(\\dfrac{1}{2}\\right)^5}{1-\\dfrac{1}{2}}\\right]=512\\left(\\dfrac{31}{32}\\right)=496$. || Check directly: $256+128+64+32+16=496$."
    ],
    "answer": "$496$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.25; also NCERT Ex. 8.2 Q19",
    "tags": [
      "Corresponding products",
      "GP sum"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-032",
    "chapter": "Sequences and Series",
    "topic": "A.M. and G.M. — ratio of numbers",
    "level": "Medium",
    "prompt": "The sum of two (positive) numbers is $6$ times their geometric mean. Show that the numbers are in the ratio $\\left(3+2\\sqrt{2}\\right):\\left(3-2\\sqrt{2}\\right)$.",
    "steps": [
      "Let the numbers be $a$ and $b$ with $a>b$. Then $a+b=6\\sqrt{ab}$, so $\\dfrac{a+b}{2\\sqrt{ab}}=\\dfrac{3}{1}$.",
      "By componendo and dividendo: $\\dfrac{a+b+2\\sqrt{ab}}{a+b-2\\sqrt{ab}}=\\dfrac{3+1}{3-1}$, i.e. $\\dfrac{\\left(\\sqrt{a}+\\sqrt{b}\\right)^2}{\\left(\\sqrt{a}-\\sqrt{b}\\right)^2}=\\dfrac{2}{1}$, so $\\dfrac{\\sqrt{a}+\\sqrt{b}}{\\sqrt{a}-\\sqrt{b}}=\\dfrac{\\sqrt{2}}{1}$.",
      "Apply componendo and dividendo again: $\\dfrac{2\\sqrt{a}}{2\\sqrt{b}}=\\dfrac{\\sqrt{2}+1}{\\sqrt{2}-1}$, so $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\dfrac{\\sqrt{2}+1}{\\sqrt{2}-1}$.",
      "Squaring, $\\dfrac{a}{b}=\\dfrac{\\left(\\sqrt{2}+1\\right)^2}{\\left(\\sqrt{2}-1\\right)^2}=\\dfrac{3+2\\sqrt{2}}{3-2\\sqrt{2}}$. || Hence $a:b=\\left(3+2\\sqrt{2}\\right):\\left(3-2\\sqrt{2}\\right)$ (the reciprocal if the smaller number is taken first)."
    ],
    "answer": "$a:b=\\left(3+2\\sqrt{2}\\right):\\left(3-2\\sqrt{2}\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.33; also NCERT Ex. 8.2 Q28",
    "tags": [
      "Componendo and dividendo",
      "Geometric mean",
      "Ratio"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-033",
    "chapter": "Sequences and Series",
    "topic": "Geometric mean — finding x",
    "level": "Medium",
    "prompt": "For what values of $x$ are the numbers $-\\dfrac{2}{7},\\ x,\\ -\\dfrac{7}{2}$ in G.P.?",
    "steps": [
      "In a G.P. the middle term is the geometric mean of its neighbours, so $x^2=\\left(-\\dfrac{2}{7}\\right)\\left(-\\dfrac{7}{2}\\right)=1$.",
      "Hence $x=\\pm\\sqrt{1}=\\pm1$. || Check: for $x=1$ the common ratio is $-\\dfrac{7}{2}$, and for $x=-1$ it is $\\dfrac{7}{2}$."
    ],
    "answer": "$x=1$ or $x=-1$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.14; also NCERT Ex. 8.2 Q6",
    "tags": [
      "Geometric mean",
      "Sign cases"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-034",
    "chapter": "Sequences and Series",
    "topic": "Sum of a G.P. — number of terms",
    "level": "Medium",
    "prompt": "How many terms of the G.P. $3,\\ 3^2,\\ 3^3,\\ \\ldots$ are needed to give the sum $120$?",
    "steps": [
      "Here $a=3$ and $r=3>1$. Let $n$ terms be needed, so $S_n=3\\left[\\dfrac{3^n-1}{3-1}\\right]=120$.",
      "Then $\\dfrac{3^n-1}{2}=40$, so $3^n-1=80$ and $3^n=81=3^4$. Hence $n=4$. || Check: $3+9+27+81=120$."
    ],
    "answer": "$4$ terms",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.20 (homework); also NCERT Ex. 8.2 Q13",
    "tags": [
      "GP sum",
      "Equating powers"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-035",
    "chapter": "Sequences and Series",
    "topic": "Geometric progression — inserting terms",
    "level": "Medium",
    "prompt": "Insert two numbers between $3$ and $81$ so that the resulting sequence is a G.P.",
    "steps": [
      "Let the G.P. be $3,\\ \\square,\\ \\square,\\ 81$, so $a=3$ and $a_4=81$.",
      "$ar^3=81$, so $3r^3=81$, $r^3=27$ and $r=3$.",
      "The inserted numbers are $a_2=3(3)=9$ and $a_3=3(3)^2=27$."
    ],
    "answer": "$9$ and $27$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.31; also NCERT Ex. 8.2 Q26",
    "tags": [
      "Inserting geometric means",
      "General term"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sequences-and-series-036",
    "chapter": "Sequences and Series",
    "topic": "A.M. and G.M. — quadratic equation",
    "level": "Medium",
    "prompt": "If the A.M. and G.M. of the roots of a quadratic equation are $8$ and $5$ respectively, obtain the quadratic equation.",
    "steps": [
      "Let the roots be $a$ and $b$. A.M. $=\\dfrac{a+b}{2}=8$, so $a+b=16$.",
      "G.M. $=\\sqrt{ab}=5$, so $ab=25$.",
      "The equation with roots $a,b$ is $x^2-(a+b)x+ab=0$, i.e. $x^2-16x+25=0$."
    ],
    "answer": "$x^2-16x+25=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.35; also NCERT Ex. 8.2 Q32",
    "tags": [
      "Arithmetic mean",
      "Geometric mean",
      "Quadratic equation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-001",
    "chapter": "Sets",
    "topic": "Subsets",
    "level": "Medium",
    "prompt": "Two finite sets have $m$ and $n$ elements respectively. The total number of subsets of the first set is $56$ more than the total number of subsets of the second set. Find $m$ and $n$.",
    "steps": [
      "Number of subsets are $2^m$ and $2^n$, so $2^m-2^n=56$.",
      "Factor the smaller power: $2^n(2^{m-n}-1)=56=2^3\\cdot 7$.",
      "The bracket $2^{m-n}-1$ is odd, so it must be the odd factor $7$, and $2^n=2^3$.||Thus $n=3$ and $2^{m-n}-1=7$, giving $m-n=3$.",
      "Hence $m=6$. Check: $2^6-2^3=64-8=56$."
    ],
    "answer": "$m=6,\\ n=3$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 25",
    "tags": [
      "Subset counting",
      "Factorisation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-002",
    "chapter": "Sets",
    "topic": "Subsets",
    "level": "Hard",
    "prompt": "If $X=\\{8^n-7n-1\\mid n\\in\\mathbb{N}\\}$ and $Y=\\{49n-49\\mid n\\in\\mathbb{N}\\}$, prove that $X\\subset Y$.",
    "steps": [
      "Take an arbitrary element of $X$, say $8^n-7n-1$ with $n\\in\\mathbb{N}$. It is enough to show it is a multiple of $49$.",
      "Write $8^n=(1+7)^n=1+7n+\\binom{n}{2}7^2+\\binom{n}{3}7^3+\\cdots+7^n$ by the binomial theorem (for $n=1$ the later terms are absent).",
      "Subtracting $7n+1$ leaves $8^n-7n-1=49\\left[\\binom{n}{2}+\\binom{n}{3}7+\\cdots+7^{n-2}\\right]=49k$, where $k$ is a non-negative integer.",
      "Then $49k=49(k+1)-49$ with $k+1\\in\\mathbb{N}$, so the element belongs to $Y$. Hence every element of $X$ is in $Y$, i.e. $X\\subset Y$."
    ],
    "answer": "$X\\subset Y$ is proved.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 26",
    "tags": [
      "Element method",
      "Binomial expansion",
      "Divisibility"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-003",
    "chapter": "Sets",
    "topic": "Operations on sets",
    "level": "Hard",
    "prompt": "Let $A$, $B$ and $C$ be sets such that $A\\cup B=A\\cup C$ and $A\\cap B=A\\cap C$. Show that $B=C$.",
    "steps": [
      "Start from $A\\cup B=A\\cup C$ and take intersection with $B$ on both sides: $B\\cap(A\\cup B)=B\\cap(A\\cup C)$.",
      "Distributing, $(B\\cap A)\\cup B=(B\\cap A)\\cup(B\\cap C)$. Since $A\\cap B\\subset B$, the left side is $B$, so $B=(A\\cap B)\\cup(B\\cap C)$ ...(1)",
      "Similarly, taking intersection with $C$ on both sides of $A\\cup B=A\\cup C$ gives $C=(A\\cap C)\\cup(B\\cap C)$ ...(2)",
      "But $A\\cap B=A\\cap C$ is given, so the right sides of (1) and (2) are equal. Therefore $B=C$."
    ],
    "answer": "$B=C$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 50",
    "tags": [
      "Taking intersection both sides",
      "Distributive law"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-004",
    "chapter": "Sets",
    "topic": "Operations on sets",
    "level": "Hard",
    "prompt": "Let $A$ and $B$ be sets. If $A\\cap X=B\\cap X=\\varnothing$ and $A\\cup X=B\\cup X$ for some set $X$, show that $A=B$.",
    "steps": [
      "From $A\\cup X=B\\cup X$, take intersection with $A$ on both sides: $A\\cap(A\\cup X)=A\\cap(B\\cup X)$.",
      "Distributing: $A=(A\\cap B)\\cup(A\\cap X)=(A\\cap B)\\cup\\varnothing=A\\cap B$ ...(1), using $A\\cap X=\\varnothing$.",
      "Similarly, taking intersection with $B$ on both sides gives $B=(A\\cap B)\\cup(B\\cap X)=A\\cap B$ ...(2), using $B\\cap X=\\varnothing$.",
      "From (1) and (2), $A=A\\cap B=B$."
    ],
    "answer": "$A=B$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 52",
    "tags": [
      "Taking intersection both sides",
      "Distributive law"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-005",
    "chapter": "Sets",
    "topic": "Operations on sets",
    "level": "Medium",
    "prompt": "Show that $A\\cup B=A\\cap B$ implies $A=B$.",
    "steps": [
      "Let $x\\in A$ be arbitrary. Then $x\\in A\\cup B$, and since $A\\cup B=A\\cap B$, we get $x\\in A\\cap B$, so $x\\in B$. Thus $A\\subset B$.",
      "Similarly, let $y\\in B$. Then $y\\in A\\cup B=A\\cap B$, so $y\\in A$. Thus $B\\subset A$.",
      "Subset both ways gives $A=B$."
    ],
    "answer": "$A=B$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 53",
    "tags": [
      "Element method",
      "Subset both ways"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-006",
    "chapter": "Sets",
    "topic": "Difference of sets",
    "level": "Medium",
    "prompt": "Show that if $A\\subset B$, then $C-B\\subset C-A$.",
    "steps": [
      "Let $x\\in C-B$ be arbitrary. Then $x\\in C$ but $x\\notin B$.",
      "Since $A\\subset B$, anything outside $B$ is also outside $A$; so $x\\notin A$.",
      "Thus $x\\in C$ and $x\\notin A$, i.e. $x\\in C-A$. Hence $C-B\\subset C-A$."
    ],
    "answer": "$C-B\\subset C-A$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 54",
    "tags": [
      "Element method",
      "Contrapositive"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-007",
    "chapter": "Sets",
    "topic": "Difference of sets",
    "level": "Medium",
    "prompt": "For all sets $A$, $B$ and $C$, is $(A-B)\\cap(C-B)=(A\\cap C)-B$? Justify your answer.",
    "steps": [
      "Yes. First let $x\\in(A-B)\\cap(C-B)$. Then $x\\in A$, $x\\notin B$ and $x\\in C$, $x\\notin B$, so $x\\in A\\cap C$ and $x\\notin B$, i.e. $x\\in(A\\cap C)-B$. Thus $(A-B)\\cap(C-B)\\subset(A\\cap C)-B$.",
      "Conversely, let $y\\in(A\\cap C)-B$. Then $y\\in A$, $y\\in C$ and $y\\notin B$, so $y\\in A-B$ and $y\\in C-B$, i.e. $y\\in(A-B)\\cap(C-B)$. Thus $(A\\cap C)-B\\subset(A-B)\\cap(C-B)$.",
      "Subset both ways gives equality."
    ],
    "answer": "Yes, $(A-B)\\cap(C-B)=(A\\cap C)-B$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 55",
    "tags": [
      "Element method",
      "Subset both ways"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-008",
    "chapter": "Sets",
    "topic": "Operations on sets",
    "level": "Medium",
    "prompt": "Let $A$, $B$ and $C$ be sets. Show that $A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$.",
    "steps": [
      "Let $x\\in A\\cup(B\\cap C)$. Then $x\\in A$ or ($x\\in B$ and $x\\in C$), so ($x\\in A$ or $x\\in B$) and ($x\\in A$ or $x\\in C$), i.e. $x\\in(A\\cup B)\\cap(A\\cup C)$. Hence $A\\cup(B\\cap C)\\subset(A\\cup B)\\cap(A\\cup C)$.",
      "Conversely, let $y\\in(A\\cup B)\\cap(A\\cup C)$. If $y\\in A$ we are done; otherwise $y\\in B$ and $y\\in C$, so $y\\in B\\cap C$. In both cases $y\\in A\\cup(B\\cap C)$. Hence $(A\\cup B)\\cap(A\\cup C)\\subset A\\cup(B\\cap C)$.",
      "Subset both ways gives $A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$."
    ],
    "answer": "$A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 56",
    "tags": [
      "Element method",
      "Subset both ways",
      "Distributive law"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-009",
    "chapter": "Sets",
    "topic": "Operations on sets",
    "level": "Medium",
    "prompt": "Let $A$, $B$ and $C$ be sets. Show that $A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$.",
    "steps": [
      "Let $x\\in A\\cap(B\\cup C)$. Then $x\\in A$ and ($x\\in B$ or $x\\in C$), so ($x\\in A$ and $x\\in B$) or ($x\\in A$ and $x\\in C$), i.e. $x\\in(A\\cap B)\\cup(A\\cap C)$. Hence $A\\cap(B\\cup C)\\subset(A\\cap B)\\cup(A\\cap C)$.",
      "Conversely, let $y\\in(A\\cap B)\\cup(A\\cap C)$. Then $y\\in A$ and ($y\\in B$ or $y\\in C$), so $y\\in A\\cap(B\\cup C)$. Hence $(A\\cap B)\\cup(A\\cap C)\\subset A\\cap(B\\cup C)$.",
      "Subset both ways gives $A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$."
    ],
    "answer": "$A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 57",
    "tags": [
      "Element method",
      "Subset both ways",
      "Distributive law"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-010",
    "chapter": "Sets",
    "topic": "Difference of sets",
    "level": "Medium",
    "prompt": "Show that for any sets $A$ and $B$, $A=(A\\cap B)\\cup(A-B)$ and $A\\cup(B-A)=A\\cup B$.",
    "steps": [
      "Use $A-B=A\\cap B'$. Then $(A\\cap B)\\cup(A-B)=(A\\cap B)\\cup(A\\cap B')=A\\cap(B\\cup B')=A\\cap U=A$, proving the first identity.",
      "For the second, $B-A=B\\cap A'$, so $A\\cup(B-A)=A\\cup(B\\cap A')=(A\\cup B)\\cap(A\\cup A')$ by distributivity.",
      "Since $A\\cup A'=U$, this is $(A\\cup B)\\cap U=A\\cup B$."
    ],
    "answer": "Both identities hold: $A=(A\\cap B)\\cup(A-B)$ and $A\\cup(B-A)=A\\cup B$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 58",
    "tags": [
      "Set algebra",
      "Complement laws"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-011",
    "chapter": "Sets",
    "topic": "Difference of sets",
    "level": "Medium",
    "prompt": "Use the properties of sets to prove that for all sets $A$ and $B$, $A-(A\\cap B)=A-B$.",
    "steps": [
      "Write difference as intersection with complement: $A-(A\\cap B)=A\\cap(A\\cap B)'$.",
      "By De Morgan's law, $(A\\cap B)'=A'\\cup B'$, so the expression is $A\\cap(A'\\cup B')$.",
      "Distributing, $(A\\cap A')\\cup(A\\cap B')=\\varnothing\\cup(A\\cap B')=A\\cap B'=A-B$."
    ],
    "answer": "$A-(A\\cap B)=A-B$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 60",
    "tags": [
      "Set algebra",
      "De Morgan law"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-012",
    "chapter": "Sets",
    "topic": "Subsets",
    "level": "Hard",
    "prompt": "Determine whether each statement is true or false. If true, prove it; if false, give an example. (i) If $x\\in A$ and $A\\in B$, then $x\\in B$. (ii) If $A\\in B$ and $B\\subset C$, then $A\\subset C$. (iii) If $A\\subset B$ and $B\\subset C$, then $A\\subset C$. (iv) If $A\\subset B$ and $B\\in C$, then $A\\in C$. (v) If $x\\in A$ and $A\\subset B$, then $x\\in B$. (vi) If $A\\subset B$ and $x\\notin B$, then $x\\notin A$.",
    "steps": [
      "(i) False. Take $A=\\{1\\}$, $B=\\{\\{1\\}\\}$: $1\\in A$ and $A\\in B$, but $1\\notin B$. Membership does not pass through a set of sets.",
      "(ii) False. Take $A=\\{1,2\\}$, $B=\\{\\{1,2\\},3\\}$, $C=\\{\\{1,2\\},3,4\\}$: $A\\in B$ and $B\\subset C$, but $1\\in A$ while $1\\notin C$, so $A\\not\\subset C$. What follows is only $A\\in C$.",
      "(iii) True. If $x\\in A$ then $x\\in B$ since $A\\subset B$, and then $x\\in C$ since $B\\subset C$. Hence $A\\subset C$.",
      "(iv) False. Take $A=\\{1\\}$, $B=\\{1,2\\}$, $C=\\{\\{1,2\\}\\}$: $A\\subset B$ and $B\\in C$, but $A\\notin C$.",
      "(v) True, directly from the definition of subset. (vi) True: if $x\\in A$ then by (v) $x\\in B$, contradicting $x\\notin B$; hence $x\\notin A$."
    ],
    "answer": "(i) False, (ii) False, (iii) True, (iv) False, (v) True, (vi) True.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 1, Miscellaneous Exercise Q2",
    "tags": [
      "Element versus subset",
      "Counter-example"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-013",
    "chapter": "Sets",
    "topic": "Subsets",
    "level": "Hard",
    "prompt": "Show that the following four conditions are equivalent: (i) $A\\subset B$; (ii) $A-B=\\varnothing$; (iii) $A\\cup B=B$; (iv) $A\\cap B=A$.",
    "steps": [
      "Prove the cycle (i) $\\Rightarrow$ (ii) $\\Rightarrow$ (iii) $\\Rightarrow$ (iv) $\\Rightarrow$ (i). First, if $A\\subset B$ then no element of $A$ lies outside $B$, so $A-B=\\varnothing$.",
      "If $A-B=\\varnothing$, every element of $A$ is in $B$; hence $A\\cup B$ contains nothing beyond $B$, and clearly $B\\subset A\\cup B$, so $A\\cup B=B$.",
      "If $A\\cup B=B$, intersect both sides with $A$: $A\\cap(A\\cup B)=A\\cap B$. The left side is $A$ by absorption, so $A\\cap B=A$.",
      "If $A\\cap B=A$ and $x\\in A$, then $x\\in A\\cap B$, so $x\\in B$. Hence $A\\subset B$, closing the cycle. All four conditions are therefore equivalent."
    ],
    "answer": "All four conditions are equivalent.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 1, Miscellaneous Exercise Q4",
    "tags": [
      "Equivalence cycle",
      "Element method"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-014",
    "chapter": "Sets",
    "topic": "Power set",
    "level": "Medium",
    "prompt": "Assume that $P(A)=P(B)$, where $P$ denotes the power set. Show that $A=B$.",
    "steps": [
      "Let $x\\in A$. Then $\\{x\\}\\subset A$, so $\\{x\\}\\in P(A)=P(B)$, which means $\\{x\\}\\subset B$, hence $x\\in B$. Thus $A\\subset B$.",
      "Interchanging the roles of $A$ and $B$ gives $B\\subset A$ by the same argument.",
      "Subset both ways gives $A=B$."
    ],
    "answer": "$A=B$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 1, Miscellaneous Exercise Q6",
    "tags": [
      "Power set",
      "Element method",
      "Subset both ways"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-015",
    "chapter": "Sets",
    "topic": "Power set",
    "level": "Medium",
    "prompt": "Is it true that for any sets $A$ and $B$, $P(A)\\cup P(B)=P(A\\cup B)$? Justify your answer.",
    "steps": [
      "No. Take $A=\\{1\\}$ and $B=\\{2\\}$. Then $P(A)\\cup P(B)=\\{\\varnothing,\\{1\\},\\{2\\}\\}$.",
      "But $A\\cup B=\\{1,2\\}$, so $P(A\\cup B)=\\{\\varnothing,\\{1\\},\\{2\\},\\{1,2\\}\\}$.",
      "The mixed subset $\\{1,2\\}$ is in $P(A\\cup B)$ but in neither $P(A)$ nor $P(B)$. Hence equality fails in general."
    ],
    "answer": "False in general; counter-example $A=\\{1\\}, B=\\{2\\}$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 1, Miscellaneous Exercise Q7",
    "tags": [
      "Power set",
      "Counter-example"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-016",
    "chapter": "Sets",
    "topic": "Power set",
    "level": "Medium",
    "prompt": "For any sets $A$ and $B$, show that $P(A\\cap B)=P(A)\\cap P(B)$.",
    "steps": [
      "Let $X\\in P(A\\cap B)$. Then $X\\subset A\\cap B$, so $X\\subset A$ and $X\\subset B$, giving $X\\in P(A)$ and $X\\in P(B)$, i.e. $X\\in P(A)\\cap P(B)$. Hence $P(A\\cap B)\\subset P(A)\\cap P(B)$.",
      "Conversely, let $Y\\in P(A)\\cap P(B)$. Then $Y\\subset A$ and $Y\\subset B$, so $Y\\subset A\\cap B$, i.e. $Y\\in P(A\\cap B)$. Hence $P(A)\\cap P(B)\\subset P(A\\cap B)$.",
      "Subset both ways gives $P(A\\cap B)=P(A)\\cap P(B)$."
    ],
    "answer": "$P(A\\cap B)=P(A)\\cap P(B)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 1, Miscellaneous Example 31",
    "tags": [
      "Power set",
      "Element method",
      "Subset both ways"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-017",
    "chapter": "Sets",
    "topic": "Counting with sets",
    "level": "Hard",
    "prompt": "A college awarded $38$ medals in football, $15$ in basketball and $20$ in cricket. If these medals went to a total of $58$ men and only three men got medals in all three sports, how many received medals in exactly two of the three sports?",
    "steps": [
      "Let $F$, $B$, $C$ be the medal sets. Inclusion-exclusion gives $58=38+15+20-n(F\\cap B)-n(F\\cap C)-n(B\\cap C)+3$, so $n(F\\cap B)+n(F\\cap C)+n(B\\cap C)=18$.",
      "Let $a$, $b$, $c$ be the numbers receiving medals in exactly the pairs football-basketball, football-cricket and basketball-cricket respectively. Each pairwise intersection also contains the $3$ men with all three medals, so the sum above is $(a+3)+(b+3)+(c+3)=a+b+c+9$.",
      "Thus $a+b+c+9=18$, so $a+b+c=9$."
    ],
    "answer": "$9$ men",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Chapter 1, Miscellaneous Example 34",
    "tags": [
      "Inclusion-exclusion",
      "Venn regions"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-018",
    "chapter": "Sets",
    "topic": "Operations on sets",
    "level": "Medium",
    "prompt": "For all sets $A$, $B$ and $C$, is $(A\\cap B)\\cup C=A\\cap(B\\cup C)$? Justify your statement.",
    "steps": [
      "No; a counter-example settles it. Take $A=\\{1,2,3\\}$, $B=\\{2,3,5\\}$ and $C=\\{4,5,6\\}$.",
      "Then $(A\\cap B)\\cup C=\\{2,3\\}\\cup\\{4,5,6\\}=\\{2,3,4,5,6\\}$.",
      "Whereas $A\\cap(B\\cup C)=\\{1,2,3\\}\\cap\\{2,3,4,5,6\\}=\\{2,3\\}$. The two sides differ, so the identity is false in general."
    ],
    "answer": "False in general; counter-example $A=\\{1,2,3\\}, B=\\{2,3,5\\}, C=\\{4,5,6\\}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 1, Solved Example 8",
    "tags": [
      "Counter-example"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-019",
    "chapter": "Sets",
    "topic": "Subsets",
    "level": "Hard",
    "prompt": "Let $P$ be the set of prime numbers and let $S=\\{t\\mid 2^t-1\\text{ is a prime}\\}$, where $t$ is a natural number. Prove that $S\\subset P$.",
    "steps": [
      "Let $t\\in S$, so $2^t-1$ is prime. First $t\\ne 1$, since $2^1-1=1$ is not prime.",
      "Suppose $t$ were composite, say $t=ab$ with $a,b>1$. Then $2^t-1=(2^a)^b-1=(2^a-1)\\big((2^a)^{b-1}+\\cdots+2^a+1\\big)$.",
      "Both factors exceed $1$ (since $a>1$ gives $2^a-1\\ge 3$, and the second factor has $b>1$ terms), so $2^t-1$ would be composite, contradicting $t\\in S$.",
      "Hence $t$ is not composite and $t\\ne 1$, so $t$ is prime, i.e. $t\\in P$. Therefore $S\\subset P$."
    ],
    "answer": "$S\\subset P$ is proved.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 1, Solved Example 12",
    "tags": [
      "Element method",
      "Factorisation",
      "Contradiction"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-020",
    "chapter": "Sets",
    "topic": "Difference of sets",
    "level": "Medium",
    "prompt": "Determine whether the statement is true or false. Justify your answer: for all sets $A$, $B$ and $C$, $A-(B-C)=(A-B)-C$.",
    "steps": [
      "False. Take $A=\\{1,2\\}$, $B=\\{2\\}$ and $C=\\{2\\}$. Then $B-C=\\varnothing$, so $A-(B-C)=A=\\{1,2\\}$.",
      "But $(A-B)-C=\\{1\\}-\\{2\\}=\\{1\\}$. The two sides differ.",
      "The reason: an element of both $B$ and $C$ is removed on the right but survives on the left, because $C$ first removes it from $B$. Difference is not associative."
    ],
    "answer": "False in general; counter-example $A=\\{1,2\\}, B=\\{2\\}, C=\\{2\\}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 1, Exercise Q14",
    "tags": [
      "Counter-example"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-021",
    "chapter": "Sets",
    "topic": "Difference of sets",
    "level": "Medium",
    "prompt": "Using properties of sets, prove that for all sets $A$ and $B$, $A-(A-B)=A\\cap B$.",
    "steps": [
      "Write $A-B=A\\cap B'$, so $A-(A-B)=A\\cap(A\\cap B')'$.",
      "By De Morgan's law, $(A\\cap B')'=A'\\cup B$, giving $A\\cap(A'\\cup B)$.",
      "Distributing, $(A\\cap A')\\cup(A\\cap B)=\\varnothing\\cup(A\\cap B)=A\\cap B$."
    ],
    "answer": "$A-(A-B)=A\\cap B$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 1, Exercise Q19",
    "tags": [
      "Set algebra",
      "De Morgan law"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-022",
    "chapter": "Sets",
    "topic": "Difference of sets",
    "level": "Medium",
    "prompt": "Using properties of sets, prove that for all sets $A$ and $B$, $(A\\cup B)-B=A-B$.",
    "steps": [
      "Write the difference as an intersection with a complement: $(A\\cup B)-B=(A\\cup B)\\cap B'$.",
      "Distributing, $(A\\cap B')\\cup(B\\cap B')=(A\\cap B')\\cup\\varnothing=A\\cap B'$.",
      "And $A\\cap B'=A-B$, which completes the proof."
    ],
    "answer": "$(A\\cup B)-B=A-B$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 1, Exercise Q21",
    "tags": [
      "Set algebra",
      "Distributive law"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-023",
    "chapter": "Sets",
    "topic": "Empty set",
    "level": "Medium",
    "prompt": "Let $T=\\left\\{x\\ \\middle|\\ \\dfrac{x+5}{x-7}-5=\\dfrac{4x-40}{13-x}\\right\\}$. Is $T$ an empty set? Justify your answer.",
    "steps": [
      "The fractions require $x\\ne 7$ and $x\\ne 13$; any solution must respect these restrictions.",
      "Simplify the left side: $\\dfrac{x+5}{x-7}-5=\\dfrac{x+5-5x+35}{x-7}=\\dfrac{-4x+40}{x-7}=\\dfrac{-4(x-10)}{x-7}$. The right side is $\\dfrac{4(x-10)}{13-x}=\\dfrac{-4(x-10)}{x-13}$.",
      "Hence $-4(x-10)\\left(\\dfrac{1}{x-7}-\\dfrac{1}{x-13}\\right)=0$. The bracket is never $0$ since $x-7\\ne x-13$, so $x-10=0$, i.e. $x=10$.",
      "$x=10$ satisfies the domain restrictions, so $T=\\{10\\}$, which is not empty."
    ],
    "answer": "No, $T=\\{10\\}$ is not empty.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 1, Exercise Q22",
    "tags": [
      "Domain check",
      "Factorisation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-024",
    "chapter": "Sets",
    "topic": "Complement of a set",
    "level": "Medium",
    "prompt": "Simplify $(A\\cap B')'\\cup(B\\cap C)$ for sets $A$, $B$ and $C$, proving your answer.",
    "steps": [
      "By De Morgan's law, $(A\\cap B')'=A'\\cup(B')'=A'\\cup B$.",
      "So the expression becomes $A'\\cup B\\cup(B\\cap C)=A'\\cup\\big(B\\cup(B\\cap C)\\big)$.",
      "By the absorption law $B\\cup(B\\cap C)=B$, so the expression simplifies to $A'\\cup B$."
    ],
    "answer": "$(A\\cap B')'\\cup(B\\cap C)=A'\\cup B$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 1, Exercise Q31",
    "tags": [
      "Set algebra",
      "De Morgan law",
      "Absorption law"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-sets-025",
    "chapter": "Sets",
    "topic": "Counting with sets",
    "level": "Medium",
    "prompt": "A survey shows that $63\\%$ of the people watch a news channel whereas $76\\%$ watch another channel. If $x\\%$ of the people watch both channels, find all possible values of $x$, with justification.",
    "steps": [
      "Let $A$ and $B$ be the two viewer sets, as percentages of the population. Then the percentage watching at least one is $63+76-x=139-x$.",
      "This cannot exceed $100$, so $139-x\\le 100$, giving $x\\ge 39$. Also those watching both are among the $63\\%$ watching the first channel, so $x\\le 63$.",
      "Both endpoints can occur: $x=39$ when everyone watches at least one channel, and $x=63$ when every viewer of the first channel also watches the second. Hence $39\\le x\\le 63$."
    ],
    "answer": "$39\\le x\\le 63$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Chapter 1, Exercise Q38",
    "tags": [
      "Inclusion-exclusion",
      "Bounding"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-001",
    "chapter": "Statistics",
    "topic": "Variance: remaining observations",
    "level": "Hard",
    "prompt": "The mean and variance of eight observations are $9$ and $9.25$, respectively. If six of the observations are $6,7,10,12,12$ and $13$, find the remaining two observations.",
    "steps": [
      "Let the remaining observations be $x$ and $y$. From the mean, $\\dfrac{6+7+10+12+12+13+x+y}{8}=9$, so $x+y=12$.",
      "Variance is $\\dfrac{\\sum (x_i-\\bar x)^2}{N}$. Hence $\\sum (x_i-9)^2=8(9.25)=74$. The six known squared deviations are $9+4+1+9+9+16=48$, so $(x-9)^2+(y-9)^2=26$.",
      "Put $y=12-x$: $(x-9)^2+(3-x)^2=26\\Rightarrow 2x^2-24x+64=0\\Rightarrow x^2-12x+32=0\\Rightarrow (x-4)(x-8)=0$.",
      "If $x=4$ then $y=8$; if $x=8$ then $y=4$. Check: sum $=72$ and squared-deviation sum $=48+25+1=74$."
    ],
    "answer": "The remaining observations are $4$ and $8$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 16 of 18 (also NCERT Miscellaneous Exercise Q1)",
    "tags": [
      "Remaining observations",
      "Mean and variance",
      "Quadratic equation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-002",
    "chapter": "Statistics",
    "topic": "Correcting a wrong observation",
    "level": "Hard",
    "prompt": "The mean and standard deviation of $20$ observations are $10$ and $2$, respectively. On rechecking, an observation $8$ was found incorrect. Find the correct mean and standard deviation if (i) the wrong item is omitted, (ii) it is replaced by $12$.",
    "steps": [
      "Recover the two sums first: $\\sum x=20(10)=200$ and, since $\\sigma^2=\\dfrac{\\sum x^2}{N}-\\bar x^2$, $\\sum x^2=20(2^2+10^2)=2080$.",
      "(i) Omitting $8$: $N=19$, $\\sum x=192$, $\\sum x^2=2080-64=2016$. Correct mean $=\\dfrac{192}{19}\\approx10.11$.",
      "Correct variance $=\\dfrac{2016}{19}-\\left(\\dfrac{192}{19}\\right)^2\\approx3.989$, so correct S.D. $\\approx1.997$.",
      "(ii) Replacing $8$ by $12$: $N=20$, $\\sum x=204$, $\\sum x^2=2080-64+144=2160$. Correct mean $=\\dfrac{204}{20}=10.2$.",
      "Correct variance $=\\dfrac{2160}{20}-(10.2)^2=108-104.04=3.96$, so correct S.D. $=\\sqrt{3.96}\\approx1.99$."
    ],
    "answer": "(i) Mean $\\approx10.11$, S.D. $\\approx2.00$. (ii) Mean $=10.2$, S.D. $\\approx1.99$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 17 of 18 (also NCERT Miscellaneous Exercise Q5)",
    "tags": [
      "Correcting observations",
      "Sum and sum of squares"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-003",
    "chapter": "Statistics",
    "topic": "Mean deviation about median: inclusive classes",
    "level": "Medium",
    "prompt": "Calculate the mean deviation about the median age for the age distribution of $100$ persons: $\\begin{array}{c|cccccccc}\\text{Age} & 16\\text{-}20 & 21\\text{-}25 & 26\\text{-}30 & 31\\text{-}35 & 36\\text{-}40 & 41\\text{-}45 & 46\\text{-}50 & 51\\text{-}55\\\\ \\hline \\text{Number} & 5 & 6 & 12 & 14 & 26 & 12 & 16 & 9\\end{array}$",
    "steps": [
      "The classes are inclusive, so first make them continuous by subtracting $0.5$ from each lower limit and adding $0.5$ to each upper limit: $15.5\\text{-}20.5,\\dots,50.5\\text{-}55.5$. Class marks are $18,23,28,33,38,43,48,53$.",
      "Cumulative frequencies are $5,11,23,37,63,75,91,100$. Since $N/2=50$, the median class is $35.5\\text{-}40.5$.",
      "Median $=l+\\dfrac{N/2-cf}{f}\\times h=35.5+\\dfrac{50-37}{26}\\times5=38$.",
      "$\\sum f|x_i-\\text{Med}|=5(20)+6(15)+12(10)+14(5)+26(0)+12(5)+16(10)+9(15)=735$.",
      "M.D. about median $=\\dfrac{\\sum f|x_i-\\text{Med}|}{\\sum f}=\\dfrac{735}{100}=7.35$ years."
    ],
    "answer": "Median age $=38$ years; mean deviation about the median $=7.35$ years.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 13.1, Q12",
    "tags": [
      "Inclusive classes",
      "Median class",
      "Mean deviation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-004",
    "chapter": "Statistics",
    "topic": "Mean and variance of first n natural numbers",
    "level": "Medium",
    "prompt": "Find the mean and variance of the first $n$ natural numbers.",
    "steps": [
      "$\\sum_{i=1}^{n} i=\\dfrac{n(n+1)}{2}$, so $\\bar x=\\dfrac{n+1}{2}$.",
      "$\\sum_{i=1}^{n} i^2=\\dfrac{n(n+1)(2n+1)}{6}$.",
      "Using $\\sigma^2=\\dfrac{\\sum x_i^2}{n}-\\bar x^2=\\dfrac{(n+1)(2n+1)}{6}-\\dfrac{(n+1)^2}{4}$.",
      "$\\sigma^2=\\dfrac{n+1}{12}\\big[2(2n+1)-3(n+1)\\big]=\\dfrac{(n+1)(n-1)}{12}=\\dfrac{n^2-1}{12}$."
    ],
    "answer": "Mean $=\\dfrac{n+1}{2}$; variance $=\\dfrac{n^2-1}{12}$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 13.2, Q2",
    "tags": [
      "Standard results",
      "Sum of squares"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-005",
    "chapter": "Statistics",
    "topic": "Standard deviation: inclusive classes",
    "level": "Medium",
    "prompt": "The diameters of circles (in mm) are: $\\begin{array}{c|ccccc}\\text{Diameter} & 33\\text{-}36 & 37\\text{-}40 & 41\\text{-}44 & 45\\text{-}48 & 49\\text{-}52\\\\ \\hline \\text{No. of circles} & 15 & 17 & 21 & 22 & 25\\end{array}$ Calculate the mean diameter and the standard deviation.",
    "steps": [
      "Make the classes continuous: $32.5\\text{-}36.5,\\dots,48.5\\text{-}52.5$. Class marks $x_i$ are $34.5,38.5,42.5,46.5,50.5$ and $N=100$.",
      "$\\sum f_ix_i=15(34.5)+17(38.5)+21(42.5)+22(46.5)+25(50.5)=4350$, so $\\bar x=43.5$ mm.",
      "$\\sum f_i(x_i-\\bar x)^2=15(81)+17(25)+21(1)+22(9)+25(49)=3084$.",
      "Variance $=\\dfrac{3084}{100}=30.84$, so S.D. $=\\sqrt{30.84}\\approx5.55$ mm."
    ],
    "answer": "Mean diameter $=43.5$ mm; standard deviation $\\approx5.55$ mm.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Exercise 13.2, Q10",
    "tags": [
      "Inclusive classes",
      "Class marks",
      "Standard deviation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-006",
    "chapter": "Statistics",
    "topic": "Effect of scaling on mean and variance",
    "level": "Medium",
    "prompt": "Given that $\\bar x$ is the mean and $\\sigma^2$ is the variance of $n$ observations $x_1,x_2,\\dots,x_n$, prove that the mean and variance of $ax_1,ax_2,\\dots,ax_n$ are $a\\bar x$ and $a^2\\sigma^2$ respectively, where $a\\ne0$.",
    "steps": [
      "Mean of the new observations $=\\dfrac{ax_1+ax_2+\\cdots+ax_n}{n}=a\\cdot\\dfrac{x_1+\\cdots+x_n}{n}=a\\bar x$.",
      "Each new deviation is $ax_i-a\\bar x=a(x_i-\\bar x)$.",
      "New variance $=\\dfrac{1}{n}\\sum a^2(x_i-\\bar x)^2=a^2\\cdot\\dfrac{1}{n}\\sum(x_i-\\bar x)^2=a^2\\sigma^2$.",
      "Hence the new standard deviation is $|a|\\sigma$ (the sign of $a$ disappears on squaring)."
    ],
    "answer": "New mean $=a\\bar x$ and new variance $=a^2\\sigma^2$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise, Q4",
    "tags": [
      "Change of scale",
      "Proof"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-007",
    "chapter": "Statistics",
    "topic": "Omitting incorrect observations",
    "level": "Hard",
    "prompt": "The mean and standard deviation of $100$ observations were found to be $20$ and $3$, respectively. Later it was found that three observations recorded as $21$, $21$ and $18$ were incorrect. Find the mean and standard deviation if the incorrect observations are omitted.",
    "steps": [
      "$\\sum x=100(20)=2000$ and $\\sum x^2=100(3^2+20^2)=40900$.",
      "Omitting $21,21,18$: $N=97$, $\\sum x=2000-60=1940$, $\\sum x^2=40900-(441+441+324)=39694$.",
      "Correct mean $=\\dfrac{1940}{97}=20$.",
      "Correct variance $=\\dfrac{39694}{97}-20^2\\approx409.216-400=9.216$, so S.D. $\\approx3.04$."
    ],
    "answer": "Mean $=20$; standard deviation $\\approx3.04$.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise, Q6",
    "tags": [
      "Correcting observations",
      "Sum and sum of squares"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-008",
    "chapter": "Statistics",
    "topic": "Effect of shifting on variance",
    "level": "Medium",
    "prompt": "If each observation $x_1,x_2,\\dots,x_n$ is increased by $a$, where $a$ is any positive or negative number, show that the variance remains unchanged.",
    "steps": [
      "Let $\\bar x$ be the original mean. The new observations are $y_i=x_i+a$, with mean $\\bar y=\\dfrac{\\sum(x_i+a)}{n}=\\bar x+a$.",
      "Each new deviation is $y_i-\\bar y=(x_i+a)-(\\bar x+a)=x_i-\\bar x$, exactly the old deviation.",
      "Therefore new variance $=\\dfrac{1}{n}\\sum(y_i-\\bar y)^2=\\dfrac{1}{n}\\sum(x_i-\\bar x)^2=$ original variance. The mean shifts by $a$; the spread does not."
    ],
    "answer": "The variance (and standard deviation) is unchanged by a shift of origin.",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Examples, Example 15",
    "tags": [
      "Change of origin",
      "Proof"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-009",
    "chapter": "Statistics",
    "topic": "Mean deviation of first n natural numbers (odd n)",
    "level": "Hard",
    "prompt": "Calculate the mean deviation about the mean of the set of the first $n$ natural numbers when $n$ is odd.",
    "steps": [
      "Write $n=2m+1$. The mean is $\\dfrac{n+1}{2}=m+1$, the middle number itself.",
      "Deviations from $m+1$ are $-m,\\dots,-1,0,1,\\dots,m$, so the absolute deviations are $m,\\dots,1,0,1,\\dots,m$.",
      "Sum of absolute deviations $=2(1+2+\\cdots+m)=m(m+1)$.",
      "M.D. $=\\dfrac{m(m+1)}{2m+1}$. In terms of $n$, since $m=\\dfrac{n-1}{2}$: M.D. $=\\dfrac{n^2-1}{4n}$."
    ],
    "answer": "M.D. about the mean $=\\dfrac{n^2-1}{4n}$ for odd $n$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q3",
    "tags": [
      "Mean deviation",
      "Standard results",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-010",
    "chapter": "Statistics",
    "topic": "Mean deviation of first n natural numbers (even n)",
    "level": "Hard",
    "prompt": "Calculate the mean deviation about the mean of the set of the first $n$ natural numbers when $n$ is even.",
    "steps": [
      "Write $n=2m$. The mean is $\\dfrac{n+1}{2}=m+\\dfrac12$, lying between the two middle numbers.",
      "Absolute deviations are $m-\\dfrac12,m-\\dfrac32,\\dots,\\dfrac12,\\dfrac12,\\dots,m-\\dfrac12$: each of $\\dfrac12,\\dfrac32,\\dots,m-\\dfrac12$ occurs twice.",
      "Sum $=2\\left[\\dfrac12+\\dfrac32+\\cdots+\\left(m-\\dfrac12\\right)\\right]=2\\cdot\\dfrac{m^2}{2}=m^2$.",
      "M.D. $=\\dfrac{m^2}{2m}=\\dfrac{m}{2}=\\dfrac{n}{4}$."
    ],
    "answer": "M.D. about the mean $=\\dfrac{n}{4}$ for even $n$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q4",
    "tags": [
      "Mean deviation",
      "Standard results",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-011",
    "chapter": "Statistics",
    "topic": "Combining two sets of observations",
    "level": "Hard",
    "prompt": "For data on the time taken to complete a test: number of observations $=25$, mean $=18.2$ seconds, standard deviation $=3.25$ seconds. Another set of $15$ observations $x_1,\\dots,x_{15}$ (in seconds) has $\\sum_{i=1}^{15}x_i=279$ and $\\sum_{i=1}^{15}x_i^2=5524$. Calculate the standard deviation based on all $40$ observations.",
    "steps": [
      "For the first set, $\\sum x=25(18.2)=455$ and $\\sum x^2=25\\big(3.25^2+18.2^2\\big)=25(341.8025)=8545.0625$.",
      "Combined: $\\sum x=455+279=734$ and $\\sum x^2=8545.0625+5524=14069.0625$, with $N=40$.",
      "Combined mean $=\\dfrac{734}{40}=18.35$ seconds.",
      "Variance $=\\dfrac{14069.0625}{40}-(18.35)^2=351.7266-336.7225\\approx15.004$, so S.D. $\\approx3.87$ seconds."
    ],
    "answer": "Combined standard deviation $\\approx3.87$ seconds.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q6",
    "tags": [
      "Combined data",
      "Sum and sum of squares"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-012",
    "chapter": "Statistics",
    "topic": "Combined standard deviation formula",
    "level": "Hard",
    "prompt": "The mean and standard deviation of $n_1$ observations are $\\bar x_1$ and $s_1$; those of another $n_2$ observations are $\\bar x_2$ and $s_2$. Show that the standard deviation of the combined set of $n_1+n_2$ observations is $\\sqrt{\\dfrac{n_1s_1^2+n_2s_2^2+\\dfrac{n_1n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2}{n_1+n_2}}$.",
    "steps": [
      "For each set recover the sums: $\\sum x=n_1\\bar x_1+n_2\\bar x_2$ and $\\sum x^2=n_1(s_1^2+\\bar x_1^2)+n_2(s_2^2+\\bar x_2^2)$, using $\\sum x^2=n(s^2+\\bar x^2)$.",
      "Combined mean $\\bar x=\\dfrac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}$. Combined variance $=\\dfrac{\\sum x^2}{n_1+n_2}-\\bar x^2$.",
      "Substituting and simplifying, the $\\bar x_1^2,\\bar x_2^2$ terms collapse: $(n_1+n_2)\\big(n_1\\bar x_1^2+n_2\\bar x_2^2\\big)-(n_1\\bar x_1+n_2\\bar x_2)^2=n_1n_2(\\bar x_1-\\bar x_2)^2$.",
      "Hence variance $=\\dfrac{n_1s_1^2+n_2s_2^2+\\dfrac{n_1n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2}{n_1+n_2}$, and S.D. is its square root. The last term is the extra spread caused by the two means being apart."
    ],
    "answer": "Proved: combined S.D. $=\\sqrt{\\dfrac{n_1s_1^2+n_2s_2^2+\\dfrac{n_1n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2}{n_1+n_2}}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q7",
    "tags": [
      "Combined data",
      "Proof"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-013",
    "chapter": "Statistics",
    "topic": "Combining two sets with equal standard deviation",
    "level": "Medium",
    "prompt": "Two sets, each of $20$ observations, have the same standard deviation $5$. The first set has mean $17$ and the second has mean $22$. Determine the standard deviation of the set obtained by combining the two sets.",
    "steps": [
      "$\\sum x=20(17)+20(22)=780$, so combined mean $=\\dfrac{780}{40}=19.5$.",
      "$\\sum x^2=20(5^2+17^2)+20(5^2+22^2)=20(314)+20(509)=16460$.",
      "Variance $=\\dfrac{16460}{40}-(19.5)^2=411.5-380.25=31.25$.",
      "S.D. $=\\sqrt{31.25}\\approx5.59$, larger than $5$ because the two means are $5$ apart."
    ],
    "answer": "Combined standard deviation $\\approx5.59$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q8",
    "tags": [
      "Combined data",
      "Sum and sum of squares"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-014",
    "chapter": "Statistics",
    "topic": "Unknown scale in a frequency distribution",
    "level": "Hard",
    "prompt": "The frequency distribution $\\begin{array}{c|cccccc}x & A & 2A & 3A & 4A & 5A & 6A\\\\ \\hline f & 2 & 1 & 1 & 1 & 1 & 1\\end{array}$, where $A$ is a positive integer, has variance $160$. Determine $A$.",
    "steps": [
      "Factor out $A$: the values are $A$ times $1,2,3,4,5,6$ with frequencies $2,1,1,1,1,1$, so variance $=A^2\\times$ variance of $1,\\dots,6$ with those frequencies.",
      "For $1,\\dots,6$: $N=7$, $\\sum fx=2+2+3+4+5+6=22$, $\\sum fx^2=2+4+9+16+25+36=92$.",
      "Variance $=\\dfrac{92}{7}-\\left(\\dfrac{22}{7}\\right)^2=\\dfrac{644-484}{49}=\\dfrac{160}{49}$.",
      "Thus $A^2\\cdot\\dfrac{160}{49}=160\\Rightarrow A^2=49\\Rightarrow A=7$ (positive)."
    ],
    "answer": "$A=7$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q9",
    "tags": [
      "Change of scale",
      "Unknown parameter"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-015",
    "chapter": "Statistics",
    "topic": "Frequencies given in terms of x",
    "level": "Hard",
    "prompt": "There are $60$ students in a class. The frequency distribution of marks in a test is $\\begin{array}{c|cccccc}\\text{Marks} & 0 & 1 & 2 & 3 & 4 & 5\\\\ \\hline \\text{Frequency} & x-2 & x & x^2 & (x+1)^2 & 2x & x+1\\end{array}$, where $x$ is a positive integer. Determine the mean and standard deviation of the marks.",
    "steps": [
      "Total frequency: $(x-2)+x+x^2+(x+1)^2+2x+(x+1)=60\\Rightarrow2x^2+7x-60=0$.",
      "$(2x+15)(x-4)=0$, and $x$ is a positive integer, so $x=4$. Frequencies are $2,4,16,25,8,5$.",
      "$\\sum fx=0(2)+1(4)+2(16)+3(25)+4(8)+5(5)=168$, so mean $=\\dfrac{168}{60}=2.8$.",
      "$\\sum fx^2=0+4+64+225+128+125=546$. Variance $=\\dfrac{546}{60}-(2.8)^2=9.1-7.84=1.26$, so S.D. $\\approx1.12$."
    ],
    "answer": "$x=4$; mean $=2.8$ marks, standard deviation $\\approx1.12$ marks.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q11",
    "tags": [
      "Unknown frequency",
      "Quadratic equation",
      "Standard deviation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-016",
    "chapter": "Statistics",
    "topic": "Unequal class widths",
    "level": "Medium",
    "prompt": "Find the mean and variance of the frequency distribution $\\begin{array}{c|cccc}x & 1\\le x\u003c3 & 3\\le x\u003c5 & 5\\le x\u003c7 & 7\\le x\u003c10\\\\ \\hline f & 6 & 4 & 5 & 1\\end{array}$",
    "steps": [
      "Use class marks, noting the last class is wider: marks are $2,4,6,8.5$ with frequencies $6,4,5,1$; $N=16$.",
      "$\\sum fx=12+16+30+8.5=66.5$, so mean $=\\dfrac{66.5}{16}=4.15625$.",
      "$\\sum fx^2=24+64+180+72.25=340.25$. Variance $=\\dfrac{340.25}{16}-(4.15625)^2\\approx21.266-17.274\\approx3.99$."
    ],
    "answer": "Mean $\\approx4.16$; variance $\\approx3.99$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Short Answer Q15",
    "tags": [
      "Class marks",
      "Unequal class widths"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-017",
    "chapter": "Statistics",
    "topic": "Mean deviation about median: grouped data",
    "level": "Medium",
    "prompt": "Calculate the mean deviation from the median of the data: $\\begin{array}{c|ccccc}\\text{Class interval} & 0\\text{-}6 & 6\\text{-}12 & 12\\text{-}18 & 18\\text{-}24 & 24\\text{-}30\\\\ \\hline \\text{Frequency} & 4 & 5 & 3 & 6 & 2\\end{array}$",
    "steps": [
      "$N=20$, cumulative frequencies $4,9,12,18,20$. Since $N/2=10$, the median class is $12\\text{-}18$.",
      "Median $=12+\\dfrac{10-9}{3}\\times6=14$. Class marks are $3,9,15,21,27$.",
      "$\\sum f|x_i-\\text{Med}|=4(11)+5(5)+3(1)+6(7)+2(13)=44+25+3+42+26=140$.",
      "M.D. about median $=\\dfrac{140}{20}=7$."
    ],
    "answer": "Median $=14$; mean deviation about the median $=7$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Long Answer Q17",
    "tags": [
      "Median class",
      "Mean deviation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-018",
    "chapter": "Statistics",
    "topic": "Variance by step-deviation (shortcut) method",
    "level": "Medium",
    "prompt": "The weights of coffee in $70$ jars are: $\\begin{array}{c|cccccc}\\text{Weight (g)} & 200\\text{-}201 & 201\\text{-}202 & 202\\text{-}203 & 203\\text{-}204 & 204\\text{-}205 & 205\\text{-}206\\\\ \\hline \\text{Frequency} & 13 & 27 & 18 & 10 & 1 & 1\\end{array}$ Determine the variance and standard deviation.",
    "steps": [
      "Class marks are $200.5,\\dots,205.5$. Use the shortcut method with assumed mean $A=202.5$ and $h=1$, so $d=\\dfrac{x-A}{h}$ takes values $-2,-1,0,1,2,3$.",
      "$\\sum fd=13(-2)+27(-1)+18(0)+10(1)+1(2)+1(3)=-38$ and $\\sum fd^2=52+27+0+10+4+9=102$.",
      "Variance $=h^2\\left[\\dfrac{\\sum fd^2}{\\sum f}-\\left(\\dfrac{\\sum fd}{\\sum f}\\right)^2\\right]=\\dfrac{102}{70}-\\left(\\dfrac{38}{70}\\right)^2\\approx1.457-0.295\\approx1.162$.",
      "S.D. $=\\sqrt{1.162}\\approx1.08$ g. (Mean, if needed: $202.5-\\dfrac{38}{70}\\approx201.96$ g.)"
    ],
    "answer": "Variance $\\approx1.16\\ \\text{g}^2$; standard deviation $\\approx1.08$ g.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Long Answer Q19",
    "tags": [
      "Step-deviation method",
      "Assumed mean"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-019",
    "chapter": "Statistics",
    "topic": "Mean and S.D. of an arithmetic progression",
    "level": "Hard",
    "prompt": "Determine the mean and standard deviation of the first $n$ terms of an A.P. whose first term is $a$ and common difference is $d$.",
    "steps": [
      "The terms are $a,a+d,\\dots,a+(n-1)d$. Mean $=a+\\dfrac{d}{n}\\big(0+1+\\cdots+(n-1)\\big)=a+\\dfrac{(n-1)d}{2}$.",
      "Each term is $a$ plus $d$ times $0,1,\\dots,n-1$. Shifting by $a$ does not affect variance; scaling by $d$ multiplies variance by $d^2$.",
      "The numbers $0,1,\\dots,n-1$ are the first $n$ natural numbers shifted by $-1$, so their variance is $\\dfrac{n^2-1}{12}$.",
      "Hence variance $=d^2\\cdot\\dfrac{n^2-1}{12}$ and S.D. $=|d|\\sqrt{\\dfrac{n^2-1}{12}}$."
    ],
    "answer": "Mean $=a+\\dfrac{(n-1)d}{2}$; standard deviation $=|d|\\sqrt{\\dfrac{n^2-1}{12}}$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Long Answer Q20",
    "tags": [
      "Arithmetic progression",
      "Change of origin and scale"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-020",
    "chapter": "Statistics",
    "topic": "Correcting two wrong observations",
    "level": "Hard",
    "prompt": "The mean and standard deviation of $100$ observations were found to be $40$ and $10$, respectively. At the time of calculation, two observations were wrongly taken as $30$ and $70$ in place of $3$ and $27$. Find the correct mean and standard deviation.",
    "steps": [
      "Wrong sums: $\\sum x=100(40)=4000$ and $\\sum x^2=100(10^2+40^2)=170000$.",
      "Correct $\\sum x=4000-30-70+3+27=3930$, so correct mean $=39.3$.",
      "Correct $\\sum x^2=170000-900-4900+9+729=164938$.",
      "Correct variance $=\\dfrac{164938}{100}-(39.3)^2=1649.38-1544.49=104.89$, so correct S.D. $\\approx10.24$."
    ],
    "answer": "Correct mean $=39.3$; correct standard deviation $\\approx10.24$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Long Answer Q22",
    "tags": [
      "Correcting observations",
      "Sum and sum of squares"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-021",
    "chapter": "Statistics",
    "topic": "Linear transformation: find l and k",
    "level": "Medium",
    "prompt": "Let $w_i=lx_i+k$ for $i=1,\\dots,n$, where $l>0$ and $k$ are constants. The mean of the $x_i$ is $48$ and their standard deviation is $12$; the mean of the $w_i$ is $55$ and their standard deviation is $15$. Find $l$ and $k$.",
    "steps": [
      "Scaling: S.D. of $w$ is $|l|$ times S.D. of $x$, so $15=|l|(12)$, giving $l=1.25$ since $l>0$. The shift $k$ does not affect S.D.",
      "Mean of $w$ is $l(\\text{mean of }x)+k$: $55=1.25(48)+k=60+k$.",
      "Hence $k=-5$."
    ],
    "answer": "$l=1.25$, $k=-5$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Objective Q33 (options omitted; $l>0$ stated)",
    "tags": [
      "Change of origin and scale",
      "Linear transformation"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-022",
    "chapter": "Statistics",
    "topic": "Equivalence of the two S.D. formulae",
    "level": "Medium",
    "prompt": "Show that the two formulae for the standard deviation of ungrouped data, $\\sigma=\\sqrt{\\dfrac{\\sum (x_i-\\bar x)^2}{n}}$ and $\\sigma'=\\sqrt{\\dfrac{\\sum x_i^2}{n}-\\bar x^2}$, are equivalent.",
    "steps": [
      "Expand: $\\sum(x_i-\\bar x)^2=\\sum x_i^2-2\\bar x\\sum x_i+n\\bar x^2$.",
      "Since $\\sum x_i=n\\bar x$, this is $\\sum x_i^2-2n\\bar x^2+n\\bar x^2=\\sum x_i^2-n\\bar x^2$.",
      "Dividing by $n$: $\\dfrac{\\sum(x_i-\\bar x)^2}{n}=\\dfrac{\\sum x_i^2}{n}-\\bar x^2$. Taking square roots gives $\\sigma=\\sigma'$."
    ],
    "answer": "Proved: $\\sigma=\\sigma'$.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Solved Examples, Example 3",
    "tags": [
      "Proof",
      "Shortcut formula"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-023",
    "chapter": "Statistics",
    "topic": "Sum of squared deviations is least about the mean",
    "level": "Hard",
    "prompt": "Let $\\bar x$ be the mean of $n$ values $x_1,\\dots,x_n$. Prove that (i) $\\sum_{i=1}^{n}(x_i-\\bar x)=0$, and (ii) for any $a\\ne\\bar x$, $\\sum_{i=1}^{n}(x_i-a)^2>\\sum_{i=1}^{n}(x_i-\\bar x)^2$.",
    "steps": [
      "(i) $\\sum(x_i-\\bar x)=\\sum x_i-n\\bar x=n\\bar x-n\\bar x=0$.",
      "(ii) Write $x_i-a=(x_i-\\bar x)+(\\bar x-a)$ and square: $\\sum(x_i-a)^2=\\sum(x_i-\\bar x)^2+2(\\bar x-a)\\sum(x_i-\\bar x)+n(\\bar x-a)^2$.",
      "By (i) the middle term is $0$, so $\\sum(x_i-a)^2=\\sum(x_i-\\bar x)^2+n(\\bar x-a)^2$.",
      "Since $a\\ne\\bar x$, $n(\\bar x-a)^2>0$, hence $\\sum(x_i-a)^2>\\sum(x_i-\\bar x)^2$: squared deviation is minimum about the mean."
    ],
    "answer": "Proved: deviations from the mean sum to zero, and the sum of squared deviations is least about the mean.",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise, Fill in the Blanks Q41 and Q44 (as proof)",
    "tags": [
      "Proof",
      "Properties of mean"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-024",
    "chapter": "Statistics",
    "topic": "Mean deviation about mean: grouped data, assumed mean",
    "level": "Medium",
    "prompt": "Find the mean deviation about the mean for the daily income data: $\\begin{array}{c|cccccccc}\\text{Income per day} & 0\\text{-}100 & 100\\text{-}200 & 200\\text{-}300 & 300\\text{-}400 & 400\\text{-}500 & 500\\text{-}600 & 600\\text{-}700 & 700\\text{-}800\\\\ \\hline \\text{Number of persons} & 4 & 8 & 9 & 10 & 7 & 5 & 4 & 3\\end{array}$",
    "steps": [
      "Class marks $x$ are $50,150,250,350,450,550,650,750$ with frequencies $4,8,9,10,7,5,4,3$, so $\\sum f=50$. Take assumed mean $A=350$ and $d=x-A$: $d=-300,-200,-100,0,100,200,300,400$.",
      "$\\sum fd=4(-300)+8(-200)+9(-100)+10(0)+7(100)+5(200)+4(300)+3(400)=400$, so $\\bar x=A+\\dfrac{\\sum fd}{\\sum f}=350+\\dfrac{400}{50}=358$.",
      "$|x-\\bar x|$ values are $308,208,108,8,92,192,292,392$, giving $\\sum f|x-\\bar x|=1232+1664+972+80+644+960+1168+1176=7896$.",
      "M.D. about mean $=\\dfrac{\\sum f|x-\\bar x|}{\\sum f}=\\dfrac{7896}{50}=157.92$."
    ],
    "answer": "Mean $=358$; mean deviation about the mean $=157.92$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.4",
    "tags": [
      "Mean deviation",
      "Grouped data",
      "Assumed mean",
      "Class marks"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-025",
    "chapter": "Statistics",
    "topic": "Mean deviation about median: discrete data",
    "level": "Medium",
    "prompt": "Find the mean deviation about the median for the data: $\\begin{array}{c|cccccc}x_i & 5 & 7 & 9 & 10 & 12 & 15\\\\ \\hline f_i & 8 & 6 & 2 & 2 & 2 & 6\\end{array}$",
    "steps": [
      "Cumulative frequencies are $8,14,16,18,20,26$, so $N=26$ and $N/2=13$. The $13$th and $14$th observations both lie in the cumulative frequency $14$, i.e. both equal $7$, so median $=7$.",
      "$|x-\\text{Med}|$ values are $2,0,2,3,5,8$, so $\\sum f|x-\\text{Med}|=8(2)+6(0)+2(2)+2(3)+2(5)+6(8)=84$.",
      "M.D. about median $=\\dfrac{\\sum f|x-\\text{Med}|}{\\sum f}=\\dfrac{84}{26}\\approx3.23$."
    ],
    "answer": "Median $=7$; mean deviation about the median $\\approx3.23$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.7",
    "tags": [
      "Mean deviation",
      "Median",
      "Cumulative frequency"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-026",
    "chapter": "Statistics",
    "topic": "Mean deviation about median: grouped data",
    "level": "Medium",
    "prompt": "Find the mean deviation about the median for the marks data: $\\begin{array}{c|cccccc}\\text{Marks} & 0\\text{-}10 & 10\\text{-}20 & 20\\text{-}30 & 30\\text{-}40 & 40\\text{-}50 & 50\\text{-}60\\\\ \\hline \\text{Number of girls} & 6 & 8 & 14 & 16 & 4 & 2\\end{array}$",
    "steps": [
      "$N=50$, cumulative frequencies are $6,14,28,44,48,50$. Since $N/2=25$, the median class is $20\\text{-}30$.",
      "Median $=l+\\dfrac{N/2-cf}{f}\\times h=20+\\dfrac{25-14}{14}\\times10=20+\\dfrac{110}{14}\\approx27.86$. Class marks are $5,15,25,35,45,55$.",
      "$\\sum f|x_i-\\text{Med}|\\approx6(22.86)+8(12.86)+14(2.86)+16(7.14)+4(17.14)+2(27.14)\\approx517.14$.",
      "M.D. about median $=\\dfrac{517.14}{50}\\approx10.34$ marks."
    ],
    "answer": "Median $\\approx27.86$ marks; mean deviation about the median $\\approx10.34$ marks.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.8",
    "tags": [
      "Mean deviation",
      "Median class",
      "Grouped data",
      "Class marks"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-027",
    "chapter": "Statistics",
    "topic": "Mean and standard deviation: discrete data",
    "level": "Medium",
    "prompt": "Find the mean and standard deviation for the data: $\\begin{array}{c|ccccccccc}x_i & 60 & 61 & 62 & 63 & 64 & 65 & 66 & 67 & 68\\\\ \\hline f_i & 2 & 1 & 12 & 29 & 25 & 12 & 10 & 4 & 5\\end{array}$",
    "steps": [
      "$\\sum f=100$ and $\\sum fx=120+61+744+1827+1600+780+660+268+340=6400$, so $\\bar x=\\dfrac{6400}{100}=64$.",
      "Deviations $x-\\bar x$ are $-4,-3,-2,-1,0,1,2,3,4$, so $\\sum f(x-\\bar x)^2=32+9+48+29+0+12+40+36+80=286$.",
      "Variance $=\\dfrac{286}{100}=2.86$, so S.D. $=\\sqrt{2.86}\\approx1.69$."
    ],
    "answer": "Mean $=64$; standard deviation $\\approx1.69$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.11",
    "tags": [
      "Standard deviation",
      "Discrete data"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-028",
    "chapter": "Statistics",
    "topic": "Mean and standard deviation: shortcut formula",
    "level": "Medium",
    "prompt": "Find the mean and standard deviation using the shortcut method for the data: $\\begin{array}{c|ccccccccc}x_i & 60 & 61 & 62 & 63 & 64 & 65 & 66 & 67 & 68\\\\ \\hline f_i & 2 & 1 & 12 & 29 & 25 & 12 & 10 & 4 & 5\\end{array}$",
    "steps": [
      "$\\sum f=100$ and $\\sum fx=6400$, so $\\bar x=\\dfrac{6400}{100}=64$.",
      "$\\sum fx^2=2(60^2)+1(61^2)+12(62^2)+29(63^2)+25(64^2)+12(65^2)+10(66^2)+4(67^2)+5(68^2)=409886$.",
      "By the shortcut formula, variance $=\\dfrac{\\sum fx^2}{\\sum f}-\\bar x^2=\\dfrac{409886}{100}-64^2=4098.86-4096=2.86$.",
      "S.D. $=\\sqrt{2.86}\\approx1.69$."
    ],
    "answer": "Mean $=64$; standard deviation $\\approx1.69$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.12",
    "tags": [
      "Standard deviation",
      "Shortcut method"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-029",
    "chapter": "Statistics",
    "topic": "Mean and standard deviation: assumed-mean method",
    "level": "Medium",
    "prompt": "Find the mean and standard deviation using the shortcut (assumed-mean) method for the data: $\\begin{array}{c|ccccccccc}x_i & 60 & 61 & 62 & 63 & 64 & 65 & 66 & 67 & 68\\\\ \\hline f_i & 2 & 1 & 12 & 29 & 25 & 12 & 10 & 4 & 5\\end{array}$",
    "steps": [
      "Take assumed mean $A=63$ and $d=x-A$, giving $d=-3,-2,-1,0,1,2,3,4,5$ with $\\sum f=100$.",
      "$\\sum fd=-6-2-12+0+25+24+30+16+25=100$, so $\\bar x=A+\\dfrac{\\sum fd}{\\sum f}=63+\\dfrac{100}{100}=64$.",
      "$\\sum fd^2=18+4+12+0+25+48+90+64+125=386$. Variance $=\\dfrac{\\sum fd^2}{\\sum f}-\\left(\\dfrac{\\sum fd}{\\sum f}\\right)^2=\\dfrac{386}{100}-\\left(\\dfrac{100}{100}\\right)^2=3.86-1=2.86$.",
      "S.D. $=\\sqrt{2.86}\\approx1.69$."
    ],
    "answer": "Mean $=64$; standard deviation $\\approx1.69$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.13",
    "tags": [
      "Standard deviation",
      "Assumed mean",
      "Shortcut method"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-030",
    "chapter": "Statistics",
    "topic": "Mean and variance: grouped data",
    "level": "Medium",
    "prompt": "Find the mean and variance for the frequency distribution: $\\begin{array}{c|ccccccc}\\text{Class} & 0\\text{-}30 & 30\\text{-}60 & 60\\text{-}90 & 90\\text{-}120 & 120\\text{-}150 & 150\\text{-}180 & 180\\text{-}210\\\\ \\hline \\text{Frequency} & 2 & 3 & 5 & 10 & 3 & 5 & 2\\end{array}$",
    "steps": [
      "Class marks $x$ are $15,45,75,105,135,165,195$ with frequencies $2,3,5,10,3,5,2$, so $\\sum f=30$.",
      "$\\sum fx=30+135+375+1050+405+825+390=3210$, so $\\bar x=\\dfrac{3210}{30}=107$.",
      "Deviations $x-\\bar x$ are $-92,-62,-32,-2,28,58,88$, so $\\sum f(x-\\bar x)^2=16928+11532+5120+40+2352+16820+15488=68280$.",
      "Variance $=\\dfrac{68280}{30}=2276$."
    ],
    "answer": "Mean $=107$; variance $=2276$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.14",
    "tags": [
      "Variance",
      "Grouped data",
      "Class marks"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-statistics-031",
    "chapter": "Statistics",
    "topic": "Mean and variance: step-deviation method",
    "level": "Medium",
    "prompt": "Find the mean and variance using the shortcut (step-deviation) method for the frequency distribution: $\\begin{array}{c|ccccccc}\\text{Class} & 0\\text{-}30 & 30\\text{-}60 & 60\\text{-}90 & 90\\text{-}120 & 120\\text{-}150 & 150\\text{-}180 & 180\\text{-}210\\\\ \\hline \\text{Frequency} & 2 & 3 & 5 & 10 & 3 & 5 & 2\\end{array}$",
    "steps": [
      "Class marks are $15,45,75,105,135,165,195$. Take assumed mean $A=105$ and class width $h=30$, so $d=\\dfrac{x-A}{h}$ takes values $-3,-2,-1,0,1,2,3$ with $\\sum f=30$.",
      "$\\sum fd=-6-6-5+0+3+10+6=2$, so $\\bar x=A+h\\dfrac{\\sum fd}{\\sum f}=105+30\\times\\dfrac{2}{30}=107$.",
      "$\\sum fd^2=18+12+5+0+3+20+18=76$. Variance $=h^2\\left[\\dfrac{\\sum fd^2}{\\sum f}-\\left(\\dfrac{\\sum fd}{\\sum f}\\right)^2\\right]=900\\left[\\dfrac{76}{30}-\\left(\\dfrac{2}{30}\\right)^2\\right]=2276$."
    ],
    "answer": "Mean $=107$; variance $=2276$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.15",
    "tags": [
      "Variance",
      "Step-deviation method",
      "Assumed mean"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-001",
    "chapter": "Straight Lines",
    "topic": "Angle between two lines",
    "level": "Medium",
    "prompt": "The slope of a line is double the slope of another line. If the tangent of the angle between them is $\\dfrac13$, find the slopes of the lines.",
    "steps": [
      "Ushank Sir's method: name the smaller slope first, then use the angle-between-lines formula. Let the slopes be $m$ and $2m$. || $\\tan\\theta=\\left|\\dfrac{2m-m}{1+(2m)(m)}\\right|=\\left|\\dfrac{m}{1+2m^2}\\right|$",
      "The denominator $1+2m^2$ is always positive, so removing the modulus gives two cases. || $\\dfrac{m}{1+2m^2}=\\pm\\dfrac13$",
      "Case 1: $3m=1+2m^2$, i.e. $2m^2-3m+1=0=(2m-1)(m-1)$, so $m=\\dfrac12$ or $m=1$. || Case 2: $3m=-(1+2m^2)$, i.e. $2m^2+3m+1=0=(2m+1)(m+1)$, so $m=-\\dfrac12$ or $m=-1$.",
      "Verify: for $(m,2m)=(1,2)$, $\\left|\\dfrac{2-1}{1+2}\\right|=\\dfrac13$; the other three pairs check the same way. No root is rejected."
    ],
    "answer": "The pairs of slopes are $(1,2)$, $\\left(\\dfrac12,1\\right)$, $(-1,-2)$ and $\\left(-\\dfrac12,-1\\right)$.",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 17 (also NCERT Ex 9.1 Q10)",
    "tags": [
      "Angle between lines",
      "Case work",
      "Quadratic"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-002",
    "chapter": "Straight Lines",
    "topic": "Perpendicular lines",
    "level": "Medium",
    "prompt": "A line perpendicular to the line segment joining the points $(1,0)$ and $(2,3)$ divides it in the ratio $1:n$. Find the equation of the line.",
    "steps": [
      "Ushank Sir's method: first find the point where the required line cuts the segment, using the section formula. Let $A(1,0)$, $B(2,3)$ and let $C$ divide $AB$ in the ratio $1:n$ ($n>0$ for internal division). || $C=\\left(\\dfrac{1\\cdot2+n\\cdot1}{1+n},\\dfrac{1\\cdot3+n\\cdot0}{1+n}\\right)=\\left(\\dfrac{n+2}{n+1},\\dfrac{3}{n+1}\\right)$",
      "Slope of $AB$ is $\\dfrac{3-0}{2-1}=3$. For perpendicular lines $m_1m_2=-1$, so the required slope is $-\\dfrac13$.",
      "Point-slope form through $C$: || $y-\\dfrac{3}{n+1}=-\\dfrac13\\left(x-\\dfrac{n+2}{n+1}\\right)$",
      "Multiply by $3(n+1)$ and simplify: || $x+3y=\\dfrac{n+11}{n+1}$",
      "Verify with $n=1$: $C$ is the midpoint $\\left(\\dfrac32,\\dfrac32\\right)$ and $\\dfrac32+3\\cdot\\dfrac32=6=\\dfrac{12}{2}$. Correct."
    ],
    "answer": "$x+3y=\\dfrac{n+11}{n+1}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 28 (also NCERT Ex 9.2 Q10)",
    "tags": [
      "Section formula",
      "Perpendicular slopes",
      "Point-slope form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-003",
    "chapter": "Straight Lines",
    "topic": "Angle between two lines",
    "level": "Hard",
    "prompt": "Two lines passing through the point $(2,3)$ intersect each other at an angle of $60^\\circ$. If the slope of one line is $2$, find the equation of the other line.",
    "steps": [
      "Ushank Sir's method: let the unknown slope be $p$ and put the known angle into the angle formula. || $\\tan60^\\circ=\\left|\\dfrac{p-2}{1+2p}\\right|$, i.e. $\\sqrt3=\\left|\\dfrac{p-2}{1+2p}\\right|$",
      "Removing the modulus, $\\sqrt3=\\dfrac{p-2}{1+2p}$ or $-\\sqrt3=\\dfrac{p-2}{1+2p}$. A vertical second line is impossible here: it would make an angle $\\tan^{-1}\\dfrac12\\ne60^\\circ$ with the first line, so $p$ exists.",
      "Case 1: $\\sqrt3+2\\sqrt3\\,p=p-2$, giving $p=\\dfrac{2+\\sqrt3}{1-2\\sqrt3}=-\\dfrac{8+5\\sqrt3}{11}$. || Case 2: $-\\sqrt3-2\\sqrt3\\,p=p-2$, giving $p=\\dfrac{2-\\sqrt3}{1+2\\sqrt3}=\\dfrac{5\\sqrt3-8}{11}$.",
      "Point-slope form through $(2,3)$ for each value of $p$: || $y-3=-\\dfrac{8+5\\sqrt3}{11}(x-2)$ and $y-3=\\dfrac{5\\sqrt3-8}{11}(x-2)$",
      "Verify numerically: $p\\approx-1.51$ gives $\\left|\\dfrac{p-2}{1+2p}\\right|\\approx1.73=\\tan60^\\circ$; $p\\approx0.06$ gives the same. Both lines are valid."
    ],
    "answer": "$y-3=-\\dfrac{8+5\\sqrt3}{11}(x-2)$ or $y-3=\\dfrac{5\\sqrt3-8}{11}(x-2)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 46 (also NCERT Ex 9.3 Q11)",
    "tags": [
      "Angle between lines",
      "Case work",
      "Point-slope form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-004",
    "chapter": "Straight Lines",
    "topic": "Foot of perpendicular",
    "level": "Medium",
    "prompt": "Find the coordinates of the foot of the perpendicular from the point $(-1,3)$ to the line $3x-4y-16=0$.",
    "steps": [
      "Ushank Sir's method: the foot is the intersection of the given line with the perpendicular through the point. Slope of $3x-4y-16=0$ is $\\dfrac34$, so the perpendicular has slope $-\\dfrac43$ (product of slopes $=-1$).",
      "Equation of the perpendicular through $(-1,3)$: || $y-3=-\\dfrac43(x+1)$, i.e. $4x+3y-5=0$",
      "Solve $3x-4y=16$ and $4x+3y=5$ together: multiply the first by $3$ and the second by $4$ and add to get $25x=68$; similarly $25y=-49$. || $x=\\dfrac{68}{25},\\qquad y=-\\dfrac{49}{25}$",
      "Verify: $3\\cdot\\dfrac{68}{25}-4\\cdot\\left(-\\dfrac{49}{25}\\right)=\\dfrac{204+196}{25}=16$, so the point lies on the given line."
    ],
    "answer": "$\\left(\\dfrac{68}{25},-\\dfrac{49}{25}\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 47 (also NCERT Ex 9.3 Q13)",
    "tags": [
      "Foot of perpendicular",
      "Perpendicular slopes",
      "Solving linear equations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-005",
    "chapter": "Straight Lines",
    "topic": "Distance of a point from a line",
    "level": "Hard",
    "prompt": "If $p$ and $q$ are the lengths of the perpendiculars from the origin to the lines $x\\cos\\theta-y\\sin\\theta=k\\cos2\\theta$ and $x\\sec\\theta+y\\operatorname{cosec}\\theta=k$, respectively, prove that $p^2+4q^2=k^2$.",
    "steps": [
      "Ushank Sir's method: apply the perpendicular-distance formula to each line separately. Here $\\sin\\theta\\ne0$ and $\\cos\\theta\\ne0$, otherwise $\\sec\\theta$ and $\\operatorname{cosec}\\theta$ are undefined.",
      "For the first line, written as $x\\cos\\theta-y\\sin\\theta-k\\cos2\\theta=0$: || $p=\\dfrac{|{-k\\cos2\\theta}|}{\\sqrt{\\cos^2\\theta+\\sin^2\\theta}}=|k\\cos2\\theta|$",
      "For the second line: || $q=\\dfrac{|k|}{\\sqrt{\\sec^2\\theta+\\operatorname{cosec}^2\\theta}}=\\dfrac{|k|}{\\sqrt{\\dfrac{1}{\\cos^2\\theta}+\\dfrac{1}{\\sin^2\\theta}}}=|k\\sin\\theta\\cos\\theta|$",
      "Therefore || $p^2+4q^2=k^2\\cos^22\\theta+4k^2\\sin^2\\theta\\cos^2\\theta=k^2\\left(\\cos^22\\theta+\\sin^22\\theta\\right)=k^2$",
      "since $2\\sin\\theta\\cos\\theta=\\sin2\\theta$. This proves the result."
    ],
    "answer": "$p^2+4q^2=k^2$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 49 (also NCERT Ex 9.3 Q15)",
    "tags": [
      "Perpendicular distance",
      "Trigonometric identities",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-006",
    "chapter": "Straight Lines",
    "topic": "Intercept form",
    "level": "Medium",
    "prompt": "Find the equations of the lines which cut off intercepts on the axes whose sum and product are $1$ and $-6$, respectively.",
    "steps": [
      "Ushank Sir's method: let the intercepts be $a$ and $b$ and use the intercept form $\\dfrac{x}{a}+\\dfrac{y}{b}=1$ ($a,b\\ne0$). Given $a+b=1$ and $ab=-6$.",
      "From $ab=-6$, $a=-\\dfrac6b$. Substituting in $a+b=1$: || $-\\dfrac6b+b=1\\ \\Longrightarrow\\ b^2-b-6=0\\ \\Longrightarrow\\ (b-3)(b+2)=0$",
      "So $b=3$ or $b=-2$. If $b=3$ then $a=-2$; if $b=-2$ then $a=3$. Both pairs satisfy sum $1$ and product $-6$.",
      "The two lines are || $\\dfrac{x}{-2}+\\dfrac{y}{3}=1$ and $\\dfrac{x}{3}+\\dfrac{y}{-2}=1$, i.e. $-3x+2y=6$ and $2x-3y=6$."
    ],
    "answer": "$-3x+2y=6$ and $2x-3y=6$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 51 (also NCERT Miscellaneous Exercise Q2)",
    "tags": [
      "Intercept form",
      "Quadratic",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-007",
    "chapter": "Straight Lines",
    "topic": "Angle between two lines",
    "level": "Hard",
    "prompt": "Show that the equation of the line passing through the origin and making an angle $\\theta$ with the line $y=mx+c$ is $\\dfrac{y}{x}=\\dfrac{m\\pm\\tan\\theta}{1\\mp m\\tan\\theta}$.",
    "steps": [
      "Ushank Sir's method: let the required line through the origin have slope $p$, so its equation is $y=px$. The given line has slope $m$.",
      "The angle between them is $\\theta$, so by the angle formula: || $\\tan\\theta=\\left|\\dfrac{p-m}{1+mp}\\right|$",
      "Removing the modulus, $\\pm\\tan\\theta=\\dfrac{p-m}{1+mp}$. Cross-multiplying: $\\pm\\tan\\theta\\pm mp\\tan\\theta=p-m$, so collecting the terms in $p$: || $m\\pm\\tan\\theta=p\\left(1\\mp m\\tan\\theta\\right)$",
      "Provided $1\\mp m\\tan\\theta\\ne0$, $p=\\dfrac{m\\pm\\tan\\theta}{1\\mp m\\tan\\theta}$. Since $y=px$, for $x\\ne0$: || $\\dfrac{y}{x}=\\dfrac{m\\pm\\tan\\theta}{1\\mp m\\tan\\theta}$",
      "Note: if $1\\mp m\\tan\\theta=0$ the required line is vertical ($x=0$) and the formula is undefined, which is exactly the excluded case. The two signs give the two lines making angle $\\theta$ with the given line."
    ],
    "answer": "$\\dfrac{y}{x}=\\dfrac{m\\pm\\tan\\theta}{1\\mp m\\tan\\theta}$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 54 (also NCERT Miscellaneous Exercise Q12)",
    "tags": [
      "Angle between lines",
      "Proving",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-008",
    "chapter": "Straight Lines",
    "topic": "Distance along a line",
    "level": "Medium",
    "prompt": "Find the distance of the line $4x+7y+5=0$ from the point $(1,2)$ along the line $2x-y=0$.",
    "steps": [
      "Ushank Sir's method: 'distance along a line' means travel from the point along the second line until you hit the first line, so find where the two lines meet. From $2x-y=0$, $y=2x$.",
      "Substituting in $4x+7y+5=0$: $4x+14x+5=0$, so $x=-\\dfrac{5}{18}$ and $y=-\\dfrac59$. The meeting point is $Q\\left(-\\dfrac{5}{18},-\\dfrac59\\right)$.",
      "The required distance is $PQ$ where $P(1,2)$: || $PQ=\\sqrt{\\left(1+\\dfrac{5}{18}\\right)^2+\\left(2+\\dfrac59\\right)^2}=\\sqrt{\\left(\\dfrac{23}{18}\\right)^2+\\left(\\dfrac{23}{9}\\right)^2}=\\dfrac{23}{18}\\sqrt{1+4}=\\dfrac{23\\sqrt5}{18}$ units.",
      "Verify: $Q$ satisfies $2x-y=-\\dfrac{10}{18}+\\dfrac{10}{18}=0$ and $4x+7y+5=-\\dfrac{20}{18}-\\dfrac{70}{18}+5=0$. Correct."
    ],
    "answer": "$\\dfrac{23\\sqrt5}{18}$ units",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 55 (also NCERT Miscellaneous Exercise Q14)",
    "tags": [
      "Intersection of lines",
      "Distance formula"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-009",
    "chapter": "Straight Lines",
    "topic": "Distance formula",
    "level": "Medium",
    "prompt": "Find the direction in which a straight line must be drawn through the point $(-1,2)$ so that its point of intersection with the line $x+y=4$ may be at a distance of $3$ units from this point.",
    "steps": [
      "Ushank Sir's method: let the intersection point be $A(a,b)$. It lies on $x+y=4$, so $a+b=4$, and its distance from $B(-1,2)$ is $3$: || $\\sqrt{(a+1)^2+(b-2)^2}=3$",
      "Put $a=4-b$ and square: $(5-b)^2+(b-2)^2=9$, i.e. $2b^2-14b+20=0$, so $b^2-7b+10=0=(b-5)(b-2)$. Hence $b=5$ or $b=2$.",
      "If $b=5$, $a=-1$: the line through $(-1,2)$ and $(-1,5)$ is vertical, parallel to the $y$-axis. If $b=2$, $a=2$: the line through $(-1,2)$ and $(2,2)$ is horizontal, parallel to the $x$-axis.",
      "Verify: both points satisfy $x+y=4$ and are exactly $3$ units from $(-1,2)$. Both directions are valid."
    ],
    "answer": "Parallel to the $x$-axis or parallel to the $y$-axis",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 56 (also NCERT Miscellaneous Exercise Q15)",
    "tags": [
      "Distance formula",
      "Quadratic",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-010",
    "chapter": "Straight Lines",
    "topic": "Angle between two lines",
    "level": "Hard",
    "prompt": "If the lines $y=3x+1$ and $2y=x+3$ are equally inclined to the line $y=mx+4$, find the value of $m$.",
    "steps": [
      "Ushank Sir's method: equally inclined means the angle between $y=mx+4$ and the first line equals the angle between $y=mx+4$ and the second line. The three slopes are $m$, $3$ and $\\dfrac12$.",
      "Equating the tangents of the two angles: || $\\left|\\dfrac{m-3}{1+3m}\\right|=\\left|\\dfrac{m-\\frac12}{1+\\frac{m}{2}}\\right|=\\left|\\dfrac{2m-1}{m+2}\\right|$",
      "Case 1 (same sign): $(m-3)(m+2)=(2m-1)(3m+1)$, i.e. $m^2-m-6=6m^2-m-1$, giving $5m^2+5=0$, which has no real solution. This case is rejected.",
      "Case 2 (opposite signs): $(m-3)(m+2)=-(2m-1)(3m+1)$, i.e. $7m^2-2m-7=0$. || $m=\\dfrac{2\\pm\\sqrt{4+196}}{14}=\\dfrac{1\\pm5\\sqrt2}{7}$",
      "Verify numerically for $m=\\dfrac{1+5\\sqrt2}{7}\\approx1.15$: both sides of the angle equation are approximately $0.41$. The denominators $1+3m$ and $m+2$ are non-zero for both values."
    ],
    "answer": "$m=\\dfrac{1+5\\sqrt2}{7}$ or $m=\\dfrac{1-5\\sqrt2}{7}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 57 (also NCERT Miscellaneous Exercise Q18)",
    "tags": [
      "Angle between lines",
      "Case work",
      "Quadratic"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-011",
    "chapter": "Straight Lines",
    "topic": "Distance between parallel lines",
    "level": "Medium",
    "prompt": "Find the equation of the line which is equidistant from the parallel lines $9x+6y-7=0$ and $3x+2y+6=0$.",
    "steps": [
      "Ushank Sir's method: first make the coefficients of $x$ and $y$ identical. Dividing $9x+6y-7=0$ by $3$ gives $3x+2y-\\dfrac73=0$. The required mid-parallel line has the form $3x+2y+C=0$.",
      "Equidistant from both lines means the distances to each are equal; with identical coefficients this reduces to $C$ being midway between the two constants: || $\\left|C+\\dfrac73\\right|=|C-6|$",
      "The solution between $-\\dfrac73$ and $6$ is $C=\\dfrac{-\\frac73+6}{2}=\\dfrac{11}{6}$. (The other sign case gives $-\\dfrac73=6$, impossible.)",
      "Hence the line is $3x+2y+\\dfrac{11}{6}=0$, i.e. || $18x+12y+11=0$",
      "Verify: distance to each given line is $\\dfrac{|11/6+7/3|}{\\sqrt{13}}=\\dfrac{25}{6\\sqrt{13}}$ and $\\dfrac{|11/6-6|}{\\sqrt{13}}=\\dfrac{25}{6\\sqrt{13}}$. Equal, as required."
    ],
    "answer": "$18x+12y+11=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 58 (also NCERT Miscellaneous Exercise Q20)",
    "tags": [
      "Parallel lines",
      "Perpendicular distance"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-012",
    "chapter": "Straight Lines",
    "topic": "Reflection",
    "level": "Medium",
    "prompt": "A ray of light passing through the point $(1,2)$ reflects on the $x$-axis at point $A$ and the reflected ray passes through the point $(5,3)$. Find the coordinates of $A$.",
    "steps": [
      "Ushank Sir's method: let $A=(a,0)$. Reflection means the incident and reflected rays make equal angles with the $x$-axis, on opposite sides, so their slopes have equal magnitude and opposite signs.",
      "Slope of the incident ray through $(1,2)$ and $(a,0)$ is $\\dfrac{0-2}{a-1}=-\\dfrac{2}{a-1}$. Slope of the reflected ray through $(a,0)$ and $(5,3)$ is $\\dfrac{3-0}{5-a}=\\dfrac{3}{5-a}$.",
      "Equal magnitude, opposite sign: || $-\\dfrac{2}{a-1}=-\\dfrac{3}{5-a}\\ \\Longrightarrow\\ 2(5-a)=3(a-1)\\ \\Longrightarrow\\ a=\\dfrac{13}{5}$",
      "Verify: incident slope $=-\\dfrac{2}{8/5}=-\\dfrac54$ and reflected slope $=\\dfrac{3}{12/5}=\\dfrac54$. Equal and opposite, as reflection requires. (The other modulus case, $a=-7$, gives both slopes equal to $\\dfrac14$; that is a straight-through ray, not a reflection, so it is rejected.)"
    ],
    "answer": "$A=\\left(\\dfrac{13}{5},0\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 59 (also NCERT Miscellaneous Exercise Q21)",
    "tags": [
      "Reflection",
      "Slope",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-013",
    "chapter": "Straight Lines",
    "topic": "Perpendicular lines",
    "level": "Medium",
    "prompt": "A person standing at the junction (crossing) of two straight paths represented by the equations $2x-3y+4=0$ and $3x+4y-5=0$ wants to reach the path whose equation is $6x-7y+8=0$ in the least time. Find the equation of the path that he should follow.",
    "steps": [
      "Ushank Sir's method: least time means shortest distance, i.e. walk perpendicular to the target path, starting from the junction. First find the junction: solve $2x-3y=-4$ and $3x+4y=5$.",
      "Multiplying the first by $4$ and the second by $3$ and adding: $17x=-1$, so $x=-\\dfrac{1}{17}$; then $y=\\dfrac{22}{17}$. The junction is $\\left(-\\dfrac{1}{17},\\dfrac{22}{17}\\right)$.",
      "Slope of the target path $6x-7y+8=0$ is $\\dfrac67$, so the perpendicular path has slope $-\\dfrac76$ (product of slopes $=-1$).",
      "Point-slope form through the junction: || $y-\\dfrac{22}{17}=-\\dfrac76\\left(x+\\dfrac{1}{17}\\right)$",
      "Multiplying by $102$ and simplifying: || $119x+102y-125=0$",
      "Verify: the junction satisfies it, since $119\\left(-\\dfrac{1}{17}\\right)+102\\left(\\dfrac{22}{17}\\right)-125=-7+132-125=0$."
    ],
    "answer": "$119x+102y-125=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide 60 (also NCERT Miscellaneous Exercise Q23)",
    "tags": [
      "Intersection of lines",
      "Perpendicular slopes",
      "Point-slope form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-014",
    "chapter": "Straight Lines",
    "topic": "Altitude of a triangle",
    "level": "Medium",
    "prompt": "In the triangle $ABC$ with vertices $A(2,3)$, $B(4,-1)$ and $C(1,2)$, find the equation and length of the altitude from the vertex $A$.",
    "steps": [
      "Ushank Sir's method: the altitude from $A$ is the line through $A$ perpendicular to $BC$. Slope of $BC$ is $\\dfrac{2-(-1)}{1-4}=-1$, so the altitude has slope $1$ (product of slopes $=-1$).",
      "Point-slope form through $A(2,3)$: || $y-3=1(x-2)$, i.e. $x-y+1=0$",
      "Equation of $BC$: $y-2=-1(x-1)$, i.e. $x+y-3=0$. The length of the altitude is the perpendicular distance from $A$ to $BC$: || $d=\\dfrac{|2+3-3|}{\\sqrt{1^2+1^2}}=\\dfrac{2}{\\sqrt2}=\\sqrt2$ units.",
      "Verify: $A(2,3)$ satisfies $x-y+1=0$, and the foot of the altitude, found by solving $x-y+1=0$ with $x+y-3=0$, is $(1,2)=C$ itself, at distance $\\sqrt{(2-1)^2+(3-2)^2}=\\sqrt2$ from $A$."
    ],
    "answer": "Altitude: $x-y+1=0$; length $\\sqrt2$ units",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Ex 9.3 Q16",
    "tags": [
      "Altitude",
      "Perpendicular distance",
      "Point-slope form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-015",
    "chapter": "Straight Lines",
    "topic": "General equation of a line",
    "level": "Medium",
    "prompt": "Find the values of $k$ for which the line $(k-3)x-(4-k^2)y+k^2-7k+6=0$ is (a) parallel to the $x$-axis, (b) parallel to the $y$-axis, (c) passing through the origin.",
    "steps": [
      "Ushank Sir's method: read off which coefficient must vanish, then check the line does not degenerate. Write the line as $Ax+By+C=0$ with $A=k-3$, $B=-(4-k^2)$, $C=k^2-7k+6$.",
      "(a) Parallel to the $x$-axis means $A=0$ and $B\\ne0$: $k=3$, and then $B=-(4-9)=5\\ne0$. Valid.",
      "(b) Parallel to the $y$-axis means $B=0$ and $A\\ne0$: $4-k^2=0$, so $k=\\pm2$; then $A=-1$ or $-5$, both non-zero. Valid.",
      "(c) Passing through the origin means $C=0$: $k^2-7k+6=(k-1)(k-6)=0$, so $k=1$ or $k=6$. For $k=1$ the line is $-2x-3y=0$ and for $k=6$ it is $3x+32y=0$; neither degenerates. Valid."
    ],
    "answer": "(a) $k=3$; (b) $k=2$ or $k=-2$; (c) $k=1$ or $k=6$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q1",
    "tags": [
      "General equation",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-016",
    "chapter": "Straight Lines",
    "topic": "Distance of a point from a line",
    "level": "Hard",
    "prompt": "Find the perpendicular distance from the origin to the line joining the points $(\\cos\\theta,\\sin\\theta)$ and $(\\cos\\phi,\\sin\\phi)$.",
    "steps": [
      "Ushank Sir's method: write the line in two-point form, then use the perpendicular-distance formula. Assume the two points are distinct, i.e. $\\theta\\ne\\phi$ modulo $2\\pi$, otherwise there is no definite line.",
      "Two-point form, cleared of fractions, gives the line: || $(\\sin\\phi-\\sin\\theta)x-(\\cos\\phi-\\cos\\theta)y-(\\cos\\theta\\sin\\phi-\\cos\\phi\\sin\\theta)=0$",
      "Distance from the origin: || $d=\\dfrac{|\\cos\\theta\\sin\\phi-\\cos\\phi\\sin\\theta|}{\\sqrt{(\\sin\\phi-\\sin\\theta)^2+(\\cos\\phi-\\cos\\theta)^2}}=\\dfrac{|\\sin(\\phi-\\theta)|}{\\sqrt{2-2\\cos(\\phi-\\theta)}}$",
      "Now $2-2\\cos(\\phi-\\theta)=4\\sin^2\\dfrac{\\phi-\\theta}{2}$ and $\\sin(\\phi-\\theta)=2\\sin\\dfrac{\\phi-\\theta}{2}\\cos\\dfrac{\\phi-\\theta}{2}$, so the $\\sin\\dfrac{\\phi-\\theta}{2}$ factors cancel (non-zero since the points are distinct): || $d=\\left|\\cos\\dfrac{\\phi-\\theta}{2}\\right|$ units.",
      "Verify with $\\theta=0$, $\\phi=90^\\circ$: the line joins $(1,0)$ and $(0,1)$, i.e. $x+y=1$, whose distance from the origin is $\\dfrac{1}{\\sqrt2}=\\cos45^\\circ$. Correct."
    ],
    "answer": "$\\left|\\cos\\dfrac{\\phi-\\theta}{2}\\right|$ units",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q4",
    "tags": [
      "Two-point form",
      "Perpendicular distance",
      "Trigonometric identities"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-017",
    "chapter": "Straight Lines",
    "topic": "Concurrent lines",
    "level": "Hard",
    "prompt": "If the three lines $y=m_1x+c_1$, $y=m_2x+c_2$ and $y=m_3x+c_3$ are concurrent, show that $m_1(c_2-c_3)+m_2(c_3-c_1)+m_3(c_1-c_2)=0$.",
    "steps": [
      "Ushank Sir's method for concurrent lines: find where two lines meet and force the third through that point. First suppose $m_1\\ne m_2$. Solving $m_1x+c_1=m_2x+c_2$ gives the intersection point with || $x=\\dfrac{c_2-c_1}{m_1-m_2}$",
      "This point lies on the third line, and also $y=m_1x+c_1=m_3x+c_3$, so $(m_1-m_3)x=c_3-c_1$. Substituting $x$: || $(m_1-m_3)(c_2-c_1)=(c_3-c_1)(m_1-m_2)$",
      "Expanding and collecting terms: $m_1c_2-m_1c_1-m_3c_2+m_3c_1=m_1c_3-m_2c_3-m_1c_1+m_2c_1$, which rearranges to || $m_1(c_2-c_3)+m_2(c_3-c_1)+m_3(c_1-c_2)=0$",
      "Remaining cases: if two slopes are equal, say $m_1=m_2$, concurrency forces $c_1=c_2$ (otherwise the lines are parallel and distinct), and direct substitution makes the expression $0$. If all three slopes are equal, concurrency forces $c_1=c_2=c_3$ and the expression is again $0$. So the result holds in all cases."
    ],
    "answer": "$m_1(c_2-c_3)+m_2(c_3-c_1)+m_3(c_1-c_2)=0$ (proved)",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q9",
    "tags": [
      "Concurrent lines",
      "Proving",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-018",
    "chapter": "Straight Lines",
    "topic": "Intercept form",
    "level": "Medium",
    "prompt": "Find the equation of the line passing through the point of intersection of the lines $4x+7y-3=0$ and $2x-3y+1=0$ that has equal intercepts on the axes.",
    "steps": [
      "Ushank Sir's method: first find the intersection point. Solve $4x+7y=3$ and $2x-3y=-1$: doubling the second gives $4x-6y=-2$, and subtracting from the first gives $13y=5$.",
      "So $y=\\dfrac{5}{13}$ and $x=\\dfrac{1}{13}$. The line passes through $\\left(\\dfrac{1}{13},\\dfrac{5}{13}\\right)$.",
      "Equal intercepts are taken in the NCERT signed sense ($a=b$, not merely equal in magnitude), so equal intercepts $a$ on both axes means the intercept form is $\\dfrac{x}{a}+\\dfrac{y}{a}=1$, i.e. $x+y=a$ ($a\\ne0$). Substituting the point: $a=\\dfrac{1}{13}+\\dfrac{5}{13}=\\dfrac{6}{13}$.",
      "Hence the line is || $x+y=\\dfrac{6}{13}$, i.e. $13x+13y=6$.",
      "Verify: $\\left(\\dfrac{1}{13},\\dfrac{5}{13}\\right)$ satisfies $4x+7y=\\dfrac{4+35}{13}=3$ and $2x-3y=\\dfrac{2-15}{13}=-1$. Correct."
    ],
    "answer": "$13x+13y=6$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q11",
    "tags": [
      "Intersection of lines",
      "Intercept form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-019",
    "chapter": "Straight Lines",
    "topic": "Reflection",
    "level": "Medium",
    "prompt": "Find the image of the point $(3,8)$ with respect to the line $x+3y=7$, assuming the line to be a plane mirror.",
    "steps": [
      "Ushank Sir's method: the mirror line is the perpendicular bisector of the segment joining the point and its image. Let the image be $(h,k)$.",
      "Mid-point condition: $\\left(\\dfrac{h+3}{2},\\dfrac{k+8}{2}\\right)$ lies on $x+3y=7$, so || $(h+3)+3(k+8)=14$, i.e. $h+3k=-13$.",
      "Perpendicular condition: the mirror has slope $-\\dfrac13$, so the join of $(3,8)$ and $(h,k)$ has slope $3$: || $\\dfrac{k-8}{h-3}=3$, i.e. $3h-k=1$.",
      "Solving $h+3k=-13$ and $3h-k=1$: multiply the second by $3$ and add, giving $10h=-10$, so $h=-1$ and $k=-4$.",
      "Verify: mid-point of $(3,8)$ and $(-1,-4)$ is $(1,2)$, and $1+3(2)=7$, so it lies on the mirror; slope of the join is $\\dfrac{-4-8}{-1-3}=3$, perpendicular to the mirror. Correct."
    ],
    "answer": "$(-1,-4)$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q17",
    "tags": [
      "Reflection",
      "Mid-point formula",
      "Perpendicular slopes"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-020",
    "chapter": "Straight Lines",
    "topic": "Distance of a point from a line",
    "level": "Hard",
    "prompt": "Prove that the product of the lengths of the perpendiculars drawn from the points $\\left(\\sqrt{a^2-b^2},0\\right)$ and $\\left(-\\sqrt{a^2-b^2},0\\right)$ to the line $\\dfrac{x}{a}\\cos\\theta+\\dfrac{y}{b}\\sin\\theta=1$ is $b^2$.",
    "steps": [
      "Ushank Sir's method: apply the perpendicular-distance formula to each point. Assume $a^2\\ge b^2$ so the points are real, and $a,b\\ne0$. Write the line as $bx\\cos\\theta+ay\\sin\\theta-ab=0$ and let $c=\\sqrt{a^2-b^2}$.",
      "The two perpendicular lengths are || $p_1=\\dfrac{|bc\\cos\\theta-ab|}{\\sqrt{b^2\\cos^2\\theta+a^2\\sin^2\\theta}}$ and $p_2=\\dfrac{|-bc\\cos\\theta-ab|}{\\sqrt{b^2\\cos^2\\theta+a^2\\sin^2\\theta}}$",
      "Their product is || $p_1p_2=\\dfrac{|b^2c^2\\cos^2\\theta-a^2b^2|}{b^2\\cos^2\\theta+a^2\\sin^2\\theta}=\\dfrac{b^2\\left|(a^2-b^2)\\cos^2\\theta-a^2\\right|}{b^2\\cos^2\\theta+a^2\\sin^2\\theta}$",
      "Now $(a^2-b^2)\\cos^2\\theta-a^2=-a^2\\sin^2\\theta-b^2\\cos^2\\theta$, whose absolute value is exactly the denominator. Hence || $p_1p_2=b^2$",
      "Verify with $\\theta=0$: the line is $x=a$, the distances are $a-c$ and $a+c$ (for $a>0$), and their product is $a^2-c^2=b^2$. Correct."
    ],
    "answer": "$b^2$ (proved)",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q22",
    "tags": [
      "Perpendicular distance",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-021",
    "chapter": "Straight Lines",
    "topic": "Mid-point formula",
    "level": "Hard",
    "prompt": "A line is such that its segment between the lines $5x-y+4=0$ and $3x+4y-4=0$ is bisected at the point $(1,5)$. Obtain its equation.",
    "steps": [
      "Ushank Sir's method: name the two endpoints of the segment and use the mid-point condition. Let the line meet $5x-y+4=0$ at $(\\alpha_1,\\beta_1)$ and $3x+4y-4=0$ at $(\\alpha_2,\\beta_2)$. Then $\\beta_1=5\\alpha_1+4$ and $\\beta_2=\\dfrac{4-3\\alpha_2}{4}$.",
      "Mid-point $(1,5)$ gives $\\alpha_1+\\alpha_2=2$ and $\\beta_1+\\beta_2=10$, i.e. || $5\\alpha_1+4+\\dfrac{4-3\\alpha_2}{4}=10\\ \\Longrightarrow\\ 20\\alpha_1-3\\alpha_2=20$",
      "Solving with $\\alpha_2=2-\\alpha_1$: $20\\alpha_1-3(2-\\alpha_1)=20$, so $23\\alpha_1=26$ and $\\alpha_1=\\dfrac{26}{23}$, $\\beta_1=5\\cdot\\dfrac{26}{23}+4=\\dfrac{222}{23}$.",
      "The required line passes through $(1,5)$ and $\\left(\\dfrac{26}{23},\\dfrac{222}{23}\\right)$, so its slope is $\\dfrac{222/23-5}{26/23-1}=\\dfrac{107}{3}$. Point-slope form: || $y-5=\\dfrac{107}{3}(x-1)$, i.e. $107x-3y-92=0$.",
      "Verify: the second endpoint is $\\left(\\dfrac{20}{23},\\dfrac{8}{23}\\right)$; mid-point of the endpoints is $\\left(\\dfrac{46/23}{2},\\dfrac{230/23}{2}\\right)=(1,5)$. Correct."
    ],
    "answer": "$107x-3y-92=0$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Example 15",
    "tags": [
      "Mid-point formula",
      "Point-slope form",
      "Solving linear equations"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-022",
    "chapter": "Straight Lines",
    "topic": "Slope of a line",
    "level": "Medium",
    "prompt": "Find the equation of lines passing through $(1,2)$ and making an angle of $30^\\circ$ with the $y$-axis.",
    "steps": [
      "Ushank Sir's method: convert the angle with the $y$-axis into inclination with the positive $x$-axis. A line making $30^\\circ$ with the $y$-axis can lean either way, so its inclination is $90^\\circ-30^\\circ=60^\\circ$ or $90^\\circ+30^\\circ=120^\\circ$.",
      "The slopes are therefore $\\tan60^\\circ=\\sqrt3$ and $\\tan120^\\circ=-\\sqrt3$. Both cases must be kept.",
      "Point-slope form through $(1,2)$: || $y-2=\\sqrt3(x-1)$ and $y-2=-\\sqrt3(x-1)$",
      "Verify: each line passes through $(1,2)$, and inclinations $60^\\circ$ and $120^\\circ$ are each $30^\\circ$ from the $y$-axis direction ($90^\\circ$)."
    ],
    "answer": "$y-2=\\sqrt3(x-1)$ and $y-2=-\\sqrt3(x-1)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 10.3 Q7 (Short Answer)",
    "tags": [
      "Inclination",
      "Point-slope form",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-023",
    "chapter": "Straight Lines",
    "topic": "Angle between two lines",
    "level": "Hard",
    "prompt": "Find the equation of one of the sides of an isosceles right angled triangle whose hypotenuse is given by $3x+4y=4$ and the opposite vertex of the hypotenuse is $(2,2)$.",
    "steps": [
      "Ushank Sir's method: in an isosceles right angled triangle each side through the right-angle vertex makes $45^\\circ$ with the hypotenuse. Slope of the hypotenuse $3x+4y=4$ is $-\\dfrac34$. Let a side through $(2,2)$ have slope $m$.",
      "Angle condition: || $\\tan45^\\circ=\\left|\\dfrac{m+\\frac34}{1-\\frac34m}\\right|=1$",
      "Case 1: $m+\\dfrac34=1-\\dfrac34m$, giving $\\dfrac74m=\\dfrac14$, so $m=\\dfrac17$. Case 2: $m+\\dfrac34=-\\left(1-\\dfrac34m\\right)$, giving $\\dfrac14m=-\\dfrac74$, so $m=-7$. (A vertical side is impossible: it would make an angle $\\tan^{-1}\\dfrac43\\ne45^\\circ$ with the hypotenuse.)",
      "Point-slope form through $(2,2)$: || $y-2=\\dfrac17(x-2)$, i.e. $x-7y+12=0$; and $y-2=-7(x-2)$, i.e. $7x+y-16=0$.",
      "Verify: the two sides are perpendicular since $\\dfrac17\\times(-7)=-1$, as they must be at the right-angle vertex, and $(2,2)$ satisfies both equations."
    ],
    "answer": "$x-7y+12=0$ and $7x+y-16=0$ (the two sides through $(2,2)$)",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 10.3 Q12 (Short Answer)",
    "tags": [
      "Angle between lines",
      "Case work",
      "Point-slope form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-024",
    "chapter": "Straight Lines",
    "topic": "Distance of a point from a line",
    "level": "Hard",
    "prompt": "A variable line passes through a fixed point $P$. For every position of the variable line, the algebraic sum of the perpendiculars drawn from the points $(2,0)$, $(0,2)$ and $(1,1)$ on the line is zero. Find the coordinates of the point $P$.",
    "steps": [
      "Ushank Sir's method: write the variable line through the fixed point $P(x_1,y_1)$ with slope $m$: $y-y_1=m(x-x_1)$, i.e. $mx-y+(y_1-mx_1)=0$. Signed perpendicular distances from a point $(x_0,y_0)$ are $\\dfrac{mx_0-y_0+y_1-mx_1}{\\sqrt{m^2+1}}$ (same sign convention for all three points).",
      "Algebraic sum zero means the numerators sum to zero: || $\\left[2m-0\\right]+\\left[0-2\\right]+\\left[m-1\\right]+3(y_1-mx_1)=0$, i.e. $(3-3x_1)m+(3y_1-3)=0$.",
      "This must hold for every slope $m$ (the line is variable), so both coefficients vanish: $3-3x_1=0$ and $3y_1-3=0$, giving $x_1=1$, $y_1=1$.",
      "Check the vertical case separately: line $x=x_1$ has signed distances $(2-x_1)+(0-x_1)+(1-x_1)=3-3x_1=0$, again giving $x_1=1$, consistent with $P(1,1)$. Note the sum is algebraic (signed); with absolute lengths the conclusion would not follow."
    ],
    "answer": "$P=(1,1)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 10.3 Q14 (Long Answer)",
    "tags": [
      "Perpendicular distance",
      "Fixed point",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-025",
    "chapter": "Straight Lines",
    "topic": "Distance of a point from a line",
    "level": "Hard",
    "prompt": "Find the equations of the lines through the point of intersection of the lines $x-y+1=0$ and $2x-3y+5=0$ and whose distance from the point $(3,2)$ is $\\dfrac75$.",
    "steps": [
      "Ushank Sir's method: first find the intersection point. From $x-y+1=0$, $x=y-1$; substituting in $2x-3y+5=0$ gives $2y-2-3y+5=0$, so $y=3$ and $x=2$. The lines pass through $(2,3)$.",
      "Check the vertical line $x=2$ separately: its distance from $(3,2)$ is $1\\ne\\dfrac75$, so it is rejected and every required line has a slope $m$: $y-3=m(x-2)$, i.e. $mx-y+(3-2m)=0$.",
      "Distance from $(3,2)$ equals $\\dfrac75$: || $\\dfrac{|3m-2+3-2m|}{\\sqrt{m^2+1}}=\\dfrac75\\ \\Longrightarrow\\ 25(m+1)^2=49(m^2+1)$",
      "Simplifying: $24m^2-50m+24=0$, i.e. $12m^2-25m+12=(3m-4)(4m-3)=0$, so $m=\\dfrac43$ or $m=\\dfrac34$.",
      "The lines are $y-3=\\dfrac43(x-2)$ and $y-3=\\dfrac34(x-2)$, i.e. || $4x-3y+1=0$ and $3x-4y+6=0$.",
      "Verify: distance from $(3,2)$ to the first is $\\dfrac{|12-6+1|}{5}=\\dfrac75$; to the second $\\dfrac{|9-8+6|}{5}=\\dfrac75$. Correct."
    ],
    "answer": "$4x-3y+1=0$ and $3x-4y+6=0$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 10.3 Q18 (Long Answer)",
    "tags": [
      "Intersection of lines",
      "Perpendicular distance",
      "Quadratic",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-026",
    "chapter": "Straight Lines",
    "topic": "Locus",
    "level": "Medium",
    "prompt": "If the sum of the distances of a moving point in a plane from the axes is $1$, then find the locus of the point.",
    "steps": [
      "Ushank Sir's method for locus: let the moving point be $P(x,y)$. Its distance from the $y$-axis is $|x|$ and from the $x$-axis is $|y|$.",
      "The condition is therefore || $|x|+|y|=1$",
      "Removing the moduli quadrant by quadrant: in the first quadrant $x+y=1$; second $-x+y=1$; third $-x-y=1$; fourth $x-y=1$, each restricted to its quadrant.",
      "Together these are the four sides of the square with vertices $(1,0)$, $(0,1)$, $(-1,0)$ and $(0,-1)$. Verify: the mid-point $\\left(\\dfrac12,\\dfrac12\\right)$ of the first side has distance sum $\\dfrac12+\\dfrac12=1$. Correct."
    ],
    "answer": "$|x|+|y|=1$, the four sides of the square with vertices $(1,0),(0,1),(-1,0),(0,-1)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 10.3 Q19 (Long Answer)",
    "tags": [
      "Locus",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-027",
    "chapter": "Straight Lines",
    "topic": "Centroid",
    "level": "Hard",
    "prompt": "One vertex of the equilateral triangle with centroid at the origin and one side as $x+y-2=0$ is to be found. Find that vertex.",
    "steps": [
      "Ushank Sir's method: let the required vertex be $A(h,k)$ and let $D$ be the mid-point of the opposite side $x+y-2=0$. The centroid $G$ divides the median $AD$ in the ratio $2:1$, so with $G$ at the origin: || $(0,0)=\\left(\\dfrac{h+2\\alpha}{3},\\dfrac{k+2\\beta}{3}\\right)$ where $D=(\\alpha,\\beta)$, giving $\\alpha=-\\dfrac{h}{2}$, $\\beta=-\\dfrac{k}{2}$.",
      "$D$ lies on the side: $-\\dfrac{h}{2}-\\dfrac{k}{2}-2=0$, i.e. $h+k=-4$.",
      "In an equilateral triangle the median $AD$ is perpendicular to the side. The side has slope $-1$, so $AD$ has slope $1$. Slope of $AD$ is $\\dfrac{\\beta-k}{\\alpha-h}=\\dfrac{-3k/2}{-3h/2}=\\dfrac{k}{h}$ (note $h\\ne0$, else $AD$ would be vertical, not slope $1$). Hence $\\dfrac{k}{h}=1$, i.e. $k=h$.",
      "With $h+k=-4$ and $k=h$: $h=k=-2$.",
      "Verify: $D=(1,1)$ lies on $x+y-2=0$; centroid of $A(-2,-2)$ with side mid-point $(1,1)$ is $\\left(\\dfrac{-2+2}{3},\\dfrac{-2+2}{3}\\right)=(0,0)$; distance from $A$ to the side is $\\dfrac{|-2-2-2|}{\\sqrt2}=3\\sqrt2$, and the side length from the altitude of an equilateral triangle is $\\dfrac{2}{\\sqrt3}\\times3\\sqrt2=2\\sqrt6$, consistent."
    ],
    "answer": "$(-2,-2)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 10.3 Q41 (Objective Type, options removed)",
    "tags": [
      "Centroid",
      "Perpendicular slopes",
      "Mid-point formula"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-028",
    "chapter": "Straight Lines",
    "topic": "Fixed point",
    "level": "Medium",
    "prompt": "If $a$, $b$, $c$ are in A.P., then the straight lines $ax+by+c=0$ will always pass through which fixed point?",
    "steps": [
      "Ushank Sir's method: use the A.P. condition to eliminate one coefficient. $a,b,c$ in A.P. means $a+c=2b$, i.e. $c=2b-a$.",
      "Substituting: $ax+by+2b-a=0$, i.e. || $a(x-1)+b(y+2)=0$",
      "This is satisfied for all $a,b$ when $x-1=0$ and $y+2=0$, i.e. at $(1,-2)$ (provided the line is genuine, i.e. $a,b$ not both zero).",
      "Verify: at $(1,-2)$, $ax+by+c=a-2b+c=0$ exactly because $a+c=2b$. Correct."
    ],
    "answer": "$(1,-2)$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Exercise 10.3 Q42 (Fill in the Blank)",
    "tags": [
      "Fixed point",
      "Arithmetic progression"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-029",
    "chapter": "Straight Lines",
    "topic": "Area of a quadrilateral",
    "level": "Medium",
    "prompt": "Draw a quadrilateral in the Cartesian plane, whose vertices are $(-4,5)$, $(0,7)$, $(5,-5)$ and $(-4,-2)$. Also, find its area.",
    "steps": [
      "Ushank Sir's method: join a diagonal and split the quadrilateral into two triangles. Let the vertices in order be $A(-4,5)$, $B(0,7)$, $C(5,-5)$ and $D(-4,-2)$, and split along diagonal $AC$.",
      "Area of triangle $ABC$ by the coordinate area formula: || $\\dfrac12\\left|-4(7+5)+0(-5-5)+5(5-7)\\right|=\\dfrac12|-48-10|=29$ sq. units.",
      "Area of triangle $CDA$: || $\\dfrac12\\left|5(-2-5)+(-4)(5+5)+(-4)(-5+2)\\right|=\\dfrac12|-35-40+12|=\\dfrac{63}{2}$ sq. units.",
      "Adding the two parts: || $29+\\dfrac{63}{2}=\\dfrac{121}{2}=60.5$ sq. units."
    ],
    "answer": "$\\dfrac{121}{2}$ sq. units",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.7",
    "tags": [
      "Area formula",
      "Splitting into triangles"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-030",
    "chapter": "Straight Lines",
    "topic": "Distance formula",
    "level": "Medium",
    "prompt": "The base of an equilateral triangle with side $2a$ lies along the $y$-axis such that the mid-point of the base is at the origin. Find the vertices of the triangle.",
    "steps": [
      "Ushank Sir's method: the base has length $2a$ on the $y$-axis with mid-point at the origin, so its endpoints are $B(0,a)$ and $C(0,-a)$ (taking $a>0$). Let the third vertex be $A(x,0)$; it must lie on the $x$-axis, the perpendicular bisector of the base.",
      "In triangle $AOB$, where $O$ is the origin, Pythagoras gives $AB^2=BO^2+AO^2$, i.e. || $(2a)^2=a^2+AO^2\\ \\Longrightarrow\\ AO^2=3a^2\\ \\Longrightarrow\\ AO=\\sqrt3\\,a$",
      "$A$ can lie on either side of the $y$-axis, so $A=(\\sqrt3\\,a,0)$ or $A=(-\\sqrt3\\,a,0)$. Both cases are kept.",
      "Verify: distance from $(\\pm\\sqrt3\\,a,0)$ to each of $(0,a)$ and $(0,-a)$ is $\\sqrt{3a^2+a^2}=2a$, and $BC=2a$, so the triangle is equilateral."
    ],
    "answer": "$(\\sqrt3\\,a,0)$ or $(-\\sqrt3\\,a,0)$, together with $(0,a)$ and $(0,-a)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.8 (also NCERT Ex 9.1 Q2)",
    "tags": [
      "Distance formula",
      "Pythagoras theorem",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-031",
    "chapter": "Straight Lines",
    "topic": "Distance formula",
    "level": "Medium",
    "prompt": "Find a point on the $x$-axis, which is equidistant from the points $(7,6)$ and $(3,4)$.",
    "steps": [
      "Ushank Sir's method: let the point on the $x$-axis be $P(a,0)$, and equate its distances from $A(7,6)$ and $B(3,4)$: $PA=PB$.",
      "Squaring both sides: || $(a-7)^2+(0-6)^2=(a-3)^2+(0-4)^2$",
      "Expanding, $a^2-14a+49+36=a^2-6a+9+16$, so $-8a=-60$ and $a=\\dfrac{15}{2}$.",
      "Verify: $PA^2=\\left(\\dfrac12\\right)^2+36=\\dfrac{145}{4}$ and $PB^2=\\left(\\dfrac92\\right)^2+16=\\dfrac{145}{4}$. Equal, as required."
    ],
    "answer": "$\\left(\\dfrac{15}{2},0\\right)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.10",
    "tags": [
      "Distance formula",
      "Equidistant point"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-032",
    "chapter": "Straight Lines",
    "topic": "Perpendicular lines",
    "level": "Medium",
    "prompt": "Without using the Pythagoras theorem, show that the points $(4,4)$, $(3,5)$ and $(-1,-1)$ are the vertices of a right angled triangle.",
    "steps": [
      "Ushank Sir's method: without Pythagoras, use slopes — two sides are perpendicular exactly when the product of their slopes is $-1$. Let $A(4,4)$, $B(3,5)$ and $C(-1,-1)$.",
      "Slope of $AB$ is $\\dfrac{5-4}{3-4}=-1$. Slope of $AC$ is $\\dfrac{-1-4}{-1-4}=1$. (Slope of $BC$ is $\\dfrac{-1-5}{-1-3}=\\dfrac32$, not needed for the right angle.)",
      "Product of the slopes of $AB$ and $AC$ is $(-1)(1)=-1$, so $AB$ is perpendicular to $AC$.",
      "Hence the angle at $A$ is a right angle, and $ABC$ is a right angled triangle."
    ],
    "answer": "Right angled at $(4,4)$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.12",
    "tags": [
      "Slope",
      "Perpendicular slopes",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-033",
    "chapter": "Straight Lines",
    "topic": "Collinear points",
    "level": "Medium",
    "prompt": "If three points $(h,0)$, $(a,b)$ and $(0,k)$ lie on a line, show that $\\dfrac{a}{h}+\\dfrac{b}{k}=1$.",
    "steps": [
      "Ushank Sir's method: three points on one line give equal slopes for the two segments. Let $A(h,0)$, $B(a,b)$ and $C(0,k)$, with $h\\ne0$ and $k\\ne0$ so that the required expression is defined.",
      "Slope of $AB$ equals slope of $BC$: || $\\dfrac{b-0}{a-h}=\\dfrac{k-b}{0-a}$",
      "Cross-multiplying: $-ab=(a-h)(k-b)=ak-ab-hk+bh$, so the $-ab$ terms cancel and $hk=ak+bh$.",
      "Dividing by $hk$: || $1=\\dfrac{a}{h}+\\dfrac{b}{k}$",
      "This is exactly the intercept form of the line through $(h,0)$ and $(0,k)$ satisfied by $(a,b)$."
    ],
    "answer": "$\\dfrac{a}{h}+\\dfrac{b}{k}=1$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.18",
    "tags": [
      "Slope",
      "Collinear points",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-034",
    "chapter": "Straight Lines",
    "topic": "Point-slope form",
    "level": "Medium",
    "prompt": "Find the equation of the line passing through $(2,2\\sqrt3)$ and inclined with the $x$-axis at an angle of $75^\\circ$.",
    "steps": [
      "Ushank Sir's method: first get the slope from the inclination, $m=\\tan75^\\circ=\\tan(45^\\circ+30^\\circ)$.",
      "Using the tangent addition formula: || $m=\\dfrac{\\tan45^\\circ+\\tan30^\\circ}{1-\\tan45^\\circ\\tan30^\\circ}=\\dfrac{1+\\frac{1}{\\sqrt3}}{1-\\frac{1}{\\sqrt3}}=\\dfrac{\\sqrt3+1}{\\sqrt3-1}$",
      "Point-slope form through $(2,2\\sqrt3)$: || $y-2\\sqrt3=\\dfrac{\\sqrt3+1}{\\sqrt3-1}(x-2)$",
      "Clearing fractions and simplifying: || $(\\sqrt3+1)x-(\\sqrt3-1)y+4-4\\sqrt3=0$",
      "Verify: substituting $(2,2\\sqrt3)$ gives $2\\sqrt3+2-(6-2\\sqrt3)+4-4\\sqrt3=0$. Correct."
    ],
    "answer": "$(\\sqrt3+1)x-(\\sqrt3-1)y+4-4\\sqrt3=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.24",
    "tags": [
      "Inclination",
      "Point-slope form",
      "Tangent addition formula"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-035",
    "chapter": "Straight Lines",
    "topic": "Median of a triangle",
    "level": "Medium",
    "prompt": "The vertices of triangle $PQR$ are $P(2,1)$, $Q(-2,3)$ and $R(4,5)$. Find the equation of the median through the vertex $R$.",
    "steps": [
      "Ushank Sir's method: a median joins a vertex to the mid-point of the opposite side. The median through $R$ meets $PQ$ at its mid-point $M$.",
      "$M=\\left(\\dfrac{2+(-2)}{2},\\dfrac{1+3}{2}\\right)=(0,2)$.",
      "Two-point form for the line through $R(4,5)$ and $M(0,2)$: || $y-5=\\dfrac{2-5}{0-4}(x-4)=\\dfrac34(x-4)$",
      "Simplifying: || $3x-4y+8=0$",
      "Verify: $R$ gives $12-20+8=0$ and $M$ gives $0-8+8=0$. Correct."
    ],
    "answer": "$3x-4y+8=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.26",
    "tags": [
      "Mid-point formula",
      "Median",
      "Two-point form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-036",
    "chapter": "Straight Lines",
    "topic": "Perpendicular lines",
    "level": "Medium",
    "prompt": "Find the equation of the line passing through $(-3,5)$ and perpendicular to the line through the points $(2,5)$ and $(-3,6)$.",
    "steps": [
      "Ushank Sir's method: name the two lines and their slopes first. The given line through $(2,5)$ and $(-3,6)$ has slope $m_1=\\dfrac{6-5}{-3-2}=-\\dfrac15$.",
      "For perpendicular lines $m_1m_2=-1$, so the required slope is $m_2=5$.",
      "Point-slope form through $(-3,5)$: || $y-5=5(x+3)$",
      "Simplifying: || $5x-y+20=0$",
      "Verify: $(-3,5)$ gives $-15-5+20=0$, and the slopes $-\\dfrac15$ and $5$ multiply to $-1$."
    ],
    "answer": "$5x-y+20=0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.27",
    "tags": [
      "Perpendicular slopes",
      "Point-slope form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-037",
    "chapter": "Straight Lines",
    "topic": "Intercept form",
    "level": "Medium",
    "prompt": "Find the equation of the line passing through the point $(2,2)$ and cutting off intercepts on the axes whose sum is $9$.",
    "steps": [
      "Ushank Sir's method: let the intercepts be $a$ and $b$, so the line is $\\dfrac{x}{a}+\\dfrac{y}{b}=1$ with $a+b=9$, i.e. $b=9-a$ ($a\\ne0$, $a\\ne9$).",
      "The line passes through $(2,2)$: || $\\dfrac{2}{a}+\\dfrac{2}{9-a}=1\\ \\Longrightarrow\\ 18=a(9-a)$",
      "So $a^2-9a+18=0=(a-3)(a-6)$, giving $a=3$ or $a=6$. If $a=3$ then $b=6$; if $a=6$ then $b=3$. Both cases are kept.",
      "The two lines are $\\dfrac{x}{3}+\\dfrac{y}{6}=1$ and $\\dfrac{x}{6}+\\dfrac{y}{3}=1$, i.e. || $2x+y=6$ and $x+2y=6$.",
      "Verify: $(2,2)$ satisfies both, and the intercepts $(3,6)$ and $(6,3)$ each sum to $9$."
    ],
    "answer": "$2x+y=6$ and $x+2y=6$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.30",
    "tags": [
      "Intercept form",
      "Quadratic",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-038",
    "chapter": "Straight Lines",
    "topic": "Intercept form",
    "level": "Medium",
    "prompt": "$P(a,b)$ is the mid-point of a line segment between the axes. Show that the equation of the line is $\\dfrac{x}{a}+\\dfrac{y}{b}=2$.",
    "steps": [
      "Ushank Sir's method: call the axis points $(h,0)$ and $(0,k)$, so the line is $\\dfrac{x}{h}+\\dfrac{y}{k}=1$ in intercept form ($a,b\\ne0$).",
      "$P(a,b)$ is the mid-point of the segment joining them: || $(a,b)=\\left(\\dfrac{h+0}{2},\\dfrac{0+k}{2}\\right)$, so $h=2a$ and $k=2b$.",
      "Substituting in the intercept form: $\\dfrac{x}{2a}+\\dfrac{y}{2b}=1$, i.e. || $\\dfrac{x}{a}+\\dfrac{y}{b}=2$",
      "Verify: $P(a,b)$ itself gives $1+1=2$, and the intercepts read off are $2a$ and $2b$, whose segment indeed has mid-point $(a,b)$."
    ],
    "answer": "$\\dfrac{x}{a}+\\dfrac{y}{b}=2$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.32",
    "tags": [
      "Intercept form",
      "Mid-point formula",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-039",
    "chapter": "Straight Lines",
    "topic": "Intercept form",
    "level": "Medium",
    "prompt": "Point $R(h,k)$ divides a line segment between the axes in the ratio $1:2$. Find the equation of the line.",
    "steps": [
      "Ushank Sir's method: call the axis points $A(a,0)$ and $B(0,b)$, so the line is $\\dfrac{x}{a}+\\dfrac{y}{b}=1$. As drawn on the slide, $R$ divides $AB$ in the ratio $AR:RB=1:2$ (the part towards the $y$-intercept is the longer part).",
      "Section formula: || $R=\\left(\\dfrac{1\\cdot0+2a}{1+2},\\dfrac{1\\cdot b+2\\cdot0}{1+2}\\right)=\\left(\\dfrac{2a}{3},\\dfrac{b}{3}\\right)$",
      "So $h=\\dfrac{2a}{3}$ and $k=\\dfrac{b}{3}$, giving $a=\\dfrac{3h}{2}$ and $b=3k$ ($h,k\\ne0$).",
      "Substituting in the intercept form: $\\dfrac{x}{3h/2}+\\dfrac{y}{3k}=1$, i.e. || $2kx+hy=3hk$",
      "Verify: $R(h,k)$ gives $2kh+hk=3hk$, and the intercepts are $\\dfrac{3h}{2}$ and $3k$, as required."
    ],
    "answer": "$2kx+hy=3hk$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.33 (also NCERT Ex 9.2 Q18)",
    "tags": [
      "Intercept form",
      "Section formula"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-040",
    "chapter": "Straight Lines",
    "topic": "Distance of a point from a line",
    "level": "Medium",
    "prompt": "Find the points on the $x$-axis, whose distances from the line $\\dfrac{x}{3}+\\dfrac{y}{4}=1$ are $4$ units.",
    "steps": [
      "Ushank Sir's method: let the point on the $x$-axis be $P(a,0)$, and first rewrite the line in general form: $4x+3y-12=0$.",
      "Distance from $P$ to the line is $4$: || $\\dfrac{|4a+3(0)-12|}{\\sqrt{4^2+3^2}}=4\\ \\Longrightarrow\\ |4a-12|=20$",
      "Removing the modulus gives two cases. Case 1: $4a-12=20$, so $a=8$. Case 2: $4a-12=-20$, so $a=-2$. Both cases are kept.",
      "Verify: for $(8,0)$, distance $=\\dfrac{|32-12|}{5}=4$; for $(-2,0)$, distance $=\\dfrac{|-8-12|}{5}=4$. Correct."
    ],
    "answer": "$(8,0)$ and $(-2,0)$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.39",
    "tags": [
      "Perpendicular distance",
      "Case work"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-041",
    "chapter": "Straight Lines",
    "topic": "Angle between two lines",
    "level": "Medium",
    "prompt": "Find the angles between the lines $\\sqrt3\\,x+y=1$ and $x+\\sqrt3\\,y=1$.",
    "steps": [
      "Ushank Sir's method: read off the two slopes first. The first line has slope $m_1=-\\sqrt3$ and the second has slope $m_2=-\\dfrac{1}{\\sqrt3}$.",
      "Angle formula: || $\\tan\\theta=\\left|\\dfrac{m_2-m_1}{1+m_1m_2}\\right|=\\left|\\dfrac{-\\frac{1}{\\sqrt3}+\\sqrt3}{1+(-\\sqrt3)\\left(-\\frac{1}{\\sqrt3}\\right)}\\right|=\\left|\\dfrac{2/\\sqrt3}{2}\\right|=\\dfrac{1}{\\sqrt3}$",
      "So the acute angle is $\\theta=30^\\circ$, and the obtuse angle between the lines is $180^\\circ-30^\\circ=150^\\circ$.",
      "Verify from inclinations: the slopes $-\\sqrt3$ and $-\\dfrac{1}{\\sqrt3}$ give inclinations $120^\\circ$ and $150^\\circ$, differing by $30^\\circ$. Correct."
    ],
    "answer": "$30^\\circ$ and $150^\\circ$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.44",
    "tags": [
      "Angle between lines",
      "Slope"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-042",
    "chapter": "Straight Lines",
    "topic": "Perpendicular lines",
    "level": "Medium",
    "prompt": "The line through the points $(h,3)$ and $(4,1)$ intersects the line $7x-9y-19=0$ at right angle. Find the value of $h$.",
    "steps": [
      "Ushank Sir's method: name the two slopes and use the perpendicular condition $m_1m_2=-1$. The line through $(h,3)$ and $(4,1)$ has slope $m_1=\\dfrac{1-3}{4-h}=-\\dfrac{2}{4-h}$ (so $h\\ne4$; a vertical line would not be perpendicular to the given line, whose slope is not $0$).",
      "The given line $7x-9y-19=0$ has slope $m_2=\\dfrac79$.",
      "Perpendicular condition: || $-\\dfrac{2}{4-h}\\times\\dfrac79=-1\\ \\Longrightarrow\\ 14=9(4-h)=36-9h$",
      "Hence $9h=22$, i.e. $h=\\dfrac{22}{9}$.",
      "Verify: then $m_1=-\\dfrac{2}{4-22/9}=-\\dfrac{9}{7}$, and $\\left(-\\dfrac97\\right)\\left(\\dfrac79\\right)=-1$. Correct."
    ],
    "answer": "$h=\\dfrac{22}{9}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.45",
    "tags": [
      "Perpendicular slopes",
      "Slope"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-043",
    "chapter": "Straight Lines",
    "topic": "Foot of perpendicular",
    "level": "Medium",
    "prompt": "The perpendicular from the origin to the line $y=mx+c$ meets it at the point $(-1,2)$. Find the values of $m$ and $c$.",
    "steps": [
      "Ushank Sir's method: the perpendicular from the origin to the foot $(-1,2)$ has slope $\\dfrac{2-0}{-1-0}=-2$.",
      "It is perpendicular to $y=mx+c$, whose slope is $m$, so $(-2)(m)=-1$ and $m=\\dfrac12$.",
      "The foot $(-1,2)$ lies on the line: $2=\\dfrac12(-1)+c$, so $c=2+\\dfrac12=\\dfrac52$.",
      "Verify: the line $y=\\dfrac12x+\\dfrac52$ passes through $(-1,2)$, and its slope $\\dfrac12$ is perpendicular to the slope $-2$ of the line from the origin to $(-1,2)$."
    ],
    "answer": "$m=\\dfrac12$, $c=\\dfrac52$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.48",
    "tags": [
      "Foot of perpendicular",
      "Perpendicular slopes",
      "Slope-intercept form"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-044",
    "chapter": "Straight Lines",
    "topic": "Distance of a point from a line",
    "level": "Medium",
    "prompt": "If $p$ is the length of the perpendicular from the origin to the line whose intercepts on the axes are $a$ and $b$, then show that $\\dfrac{1}{p^2}=\\dfrac{1}{a^2}+\\dfrac{1}{b^2}$.",
    "steps": [
      "Ushank Sir's method: write the line in intercept form $\\dfrac{x}{a}+\\dfrac{y}{b}=1$ ($a,b\\ne0$), i.e. $\\dfrac{x}{a}+\\dfrac{y}{b}-1=0$, and apply the perpendicular-distance formula from the origin.",
      "Distance from $(0,0)$: || $p=\\dfrac{\\left|\\frac{0}{a}+\\frac{0}{b}-1\\right|}{\\sqrt{\\frac{1}{a^2}+\\frac{1}{b^2}}}=\\dfrac{1}{\\sqrt{\\frac{1}{a^2}+\\frac{1}{b^2}}}$",
      "Squaring and inverting: || $p^2=\\dfrac{1}{\\frac{1}{a^2}+\\frac{1}{b^2}}\\ \\Longrightarrow\\ \\dfrac{1}{p^2}=\\dfrac{1}{a^2}+\\dfrac{1}{b^2}$",
      "Verify with $a=b=1$: the line is $x+y=1$, whose distance from the origin is $\\dfrac{1}{\\sqrt2}$, and $\\dfrac{1}{p^2}=2=1+1$. Correct."
    ],
    "answer": "$\\dfrac{1}{p^2}=\\dfrac{1}{a^2}+\\dfrac{1}{b^2}$ (proved)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.50",
    "tags": [
      "Intercept form",
      "Perpendicular distance",
      "Proving"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-045",
    "chapter": "Straight Lines",
    "topic": "Area of a triangle",
    "level": "Medium",
    "prompt": "Find the area of the triangle formed by the lines $y-x=0$, $x+y=0$ and $x-k=0$.",
    "steps": [
      "Ushank Sir's method: find the three vertices as pairwise intersections of the lines. Solving $y-x=0$ with $x+y=0$ gives $A(0,0)$.",
      "Solving $y-x=0$ with $x-k=0$ gives $B(k,k)$, and solving $x+y=0$ with $x-k=0$ gives $C(k,-k)$.",
      "Area by the coordinate formula: || $\\dfrac12\\left|0(k+k)+k(-k-0)+k(0-k)\\right|=\\dfrac12\\left|-2k^2\\right|=k^2$ sq. units.",
      "Verify geometrically: base $BC$ is vertical with length $|2k|$, and the horizontal distance from $A(0,0)$ to the line $x=k$ is $|k|$, so area $=\\dfrac12\\times|2k|\\times|k|=k^2$. Correct (for $k=0$ the triangle degenerates and the area is $0$)."
    ],
    "answer": "$k^2$ sq. units",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.52 (also NCERT Miscellaneous Exercise Q7)",
    "tags": [
      "Intersection of lines",
      "Area formula"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-straight-lines-046",
    "chapter": "Straight Lines",
    "topic": "Concurrent lines",
    "level": "Medium",
    "prompt": "Find the value of $p$ so that the three lines $3x+y-2=0$, $px+2y-3=0$ and $2x-y-3=0$ may intersect at one point.",
    "steps": [
      "Ushank Sir's method for concurrent lines: solve two of the lines, then force the third through that point. Solve $3x+y-2=0$ and $2x-y-3=0$ together: adding gives $5x=5$, so $x=1$, and then $y=2-3x=-1$.",
      "The first and third lines meet at $(1,-1)$. For all three to intersect at one point, $(1,-1)$ must also satisfy $px+2y-3=0$.",
      "Substituting: $p(1)+2(-1)-3=0$, so $p=5$.",
      "Verify: with $p=5$, the second line is $5x+2y-3=0$ and $5-2-3=0$ at $(1,-1)$. Correct."
    ],
    "answer": "$p=5$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.53 (also NCERT Miscellaneous Exercise Q8)",
    "tags": [
      "Concurrent lines",
      "Intersection of lines"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-001",
    "chapter": "Trigonometric Functions",
    "topic": "Allied angles",
    "level": "Medium",
    "prompt": "Prove that $\\cos\\left(\\frac{3\\pi}{2}+x\\right)\\cos(2\\pi+x)\\left[\\cot\\left(\\frac{3\\pi}{2}-x\\right)+\\cot(2\\pi+x)\\right]=1$.",
    "steps": [
      "Ushank's allied-angle rule: odd multiples of $\\frac{\\pi}{2}$ change the function, even multiples do not; fix the sign from the quadrant. || $\\cos\\left(\\frac{3\\pi}{2}+x\\right)=\\sin x$, $\\cos(2\\pi+x)=\\cos x$, $\\cot\\left(\\frac{3\\pi}{2}-x\\right)=\\tan x$, $\\cot(2\\pi+x)=\\cot x$.",
      "L.H.S. $=\\sin x\\cos x\\,(\\tan x+\\cot x)=\\sin x\\cos x\\left(\\frac{\\sin x}{\\cos x}+\\frac{\\cos x}{\\sin x}\\right)$.",
      "$=\\sin x\\cos x\\cdot\\frac{\\sin^2x+\\cos^2x}{\\sin x\\cos x}=1=$ R.H.S. || Valid where $\\sin x\\cos x\\ne0$."
    ],
    "answer": "$1$ (where $\\sin x\\cos x\\ne0$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.23; also NCERT Exercise 3.3 Q9",
    "tags": [
      "Allied angles",
      "Quadrant sign"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-002",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "Prove that $\\dfrac{\\tan\\left(\\frac{\\pi}{4}+x\\right)}{\\tan\\left(\\frac{\\pi}{4}-x\\right)}=\\left(\\frac{1+\\tan x}{1-\\tan x}\\right)^2$.",
    "steps": [
      "Expand both compound tangents, using $\\tan\\frac{\\pi}{4}=1$: $\\tan\\left(\\frac{\\pi}{4}+x\\right)=\\frac{1+\\tan x}{1-\\tan x}$ and $\\tan\\left(\\frac{\\pi}{4}-x\\right)=\\frac{1-\\tan x}{1+\\tan x}$.",
      "Divide: L.H.S. $=\\frac{1+\\tan x}{1-\\tan x}\\cdot\\frac{1+\\tan x}{1-\\tan x}=\\left(\\frac{1+\\tan x}{1-\\tan x}\\right)^2=$ R.H.S.",
      "Restrictions: $\\cos x\\ne0$ and $\\tan x\\ne\\pm1$ (otherwise a side is undefined)."
    ],
    "answer": "$\\left(\\frac{1+\\tan x}{1-\\tan x}\\right)^2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.29; also NCERT Exercise 3.3 Q7",
    "tags": [
      "Compound angle",
      "Tan addition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-003",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "Prove that $\\cos\\left(\\frac{3\\pi}{4}+x\\right)-\\cos\\left(\\frac{3\\pi}{4}-x\\right)=-\\sqrt2\\sin x$.",
    "steps": [
      "Expand with $\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B$, $A=\\frac{3\\pi}{4}$, $B=x$. || $\\cos\\frac{3\\pi}{4}=-\\frac1{\\sqrt2}$ and $\\sin\\frac{3\\pi}{4}=\\frac1{\\sqrt2}$ by allied angles.",
      "L.H.S. $=\\left(-\\frac{\\cos x}{\\sqrt2}-\\frac{\\sin x}{\\sqrt2}\\right)-\\left(-\\frac{\\cos x}{\\sqrt2}+\\frac{\\sin x}{\\sqrt2}\\right)$.",
      "The $\\cos x$ terms cancel: L.H.S. $=-\\frac{2\\sin x}{\\sqrt2}=-\\sqrt2\\sin x=$ R.H.S."
    ],
    "answer": "$-\\sqrt2\\sin x$ for all real $x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.31; also NCERT Exercise 3.3 Q11",
    "tags": [
      "Compound angle",
      "Allied angles"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-004",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Medium",
    "prompt": "Prove that $\\cot 4x\\,(\\sin 5x+\\sin 3x)=\\cot x\\,(\\sin 5x-\\sin 3x)$.",
    "steps": [
      "Convert each sum/difference to a product (Ushank's pairing route): $\\sin5x+\\sin3x=2\\sin4x\\cos x$ and $\\sin5x-\\sin3x=2\\cos4x\\sin x$.",
      "L.H.S. $=\\frac{\\cos4x}{\\sin4x}\\cdot2\\sin4x\\cos x=2\\cos4x\\cos x$.",
      "R.H.S. $=\\frac{\\cos x}{\\sin x}\\cdot2\\cos4x\\sin x=2\\cos4x\\cos x=$ L.H.S. || Requires $\\sin4x\\ne0$ and $\\sin x\\ne0$."
    ],
    "answer": "Both sides $=2\\cos4x\\cos x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.33; also NCERT Exercise 3.3 Q15",
    "tags": [
      "Sum to product",
      "Pairing"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-005",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Medium",
    "prompt": "Prove that $\\dfrac{\\cos 9x-\\cos 5x}{\\sin 17x-\\sin 3x}=-\\dfrac{\\sin 2x}{\\cos 10x}$.",
    "steps": [
      "Sum-to-product on top and bottom: $\\cos9x-\\cos5x=-2\\sin7x\\sin2x$ and $\\sin17x-\\sin3x=2\\cos10x\\sin7x$.",
      "L.H.S. $=\\frac{-2\\sin7x\\sin2x}{2\\cos10x\\sin7x}=-\\frac{\\sin2x}{\\cos10x}=$ R.H.S.",
      "Cancelling $\\sin7x$ is safe: if $\\sin7x=0$ the original denominator is $0$ too. Requires $\\sin17x-\\sin3x\\ne0$ and $\\cos10x\\ne0$."
    ],
    "answer": "$-\\dfrac{\\sin2x}{\\cos10x}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.34; also NCERT Exercise 3.3 Q16",
    "tags": [
      "Sum to product",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-006",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Medium",
    "prompt": "Prove that $\\dfrac{\\cos4x+\\cos3x+\\cos2x}{\\sin4x+\\sin3x+\\sin2x}=\\cot3x$.",
    "steps": [
      "Pair the outer terms around the middle angle $3x$: $\\cos4x+\\cos2x=2\\cos3x\\cos x$ and $\\sin4x+\\sin2x=2\\sin3x\\cos x$.",
      "L.H.S. $=\\frac{2\\cos3x\\cos x+\\cos3x}{2\\sin3x\\cos x+\\sin3x}=\\frac{\\cos3x(2\\cos x+1)}{\\sin3x(2\\cos x+1)}$.",
      "Cancel $(2\\cos x+1)$ — if it were $0$, the original denominator would be $0$ — giving $\\frac{\\cos3x}{\\sin3x}=\\cot3x$."
    ],
    "answer": "$\\cot3x$ (denominator $\\ne0$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.36; also NCERT Exercise 3.3 Q21",
    "tags": [
      "Sum to product",
      "Pairing",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-007",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Hard",
    "prompt": "Prove that $\\sin x+\\sin3x+\\sin5x+\\sin7x=4\\cos x\\cos2x\\sin4x$.",
    "steps": [
      "Pair first with second and third with fourth: $(\\sin3x+\\sin x)+(\\sin7x+\\sin5x)=2\\sin2x\\cos x+2\\sin6x\\cos x$.",
      "Take out $2\\cos x$: L.H.S. $=2\\cos x\\,(\\sin2x+\\sin6x)$.",
      "Sum-to-product again: $\\sin2x+\\sin6x=2\\sin4x\\cos2x$, so L.H.S. $=4\\cos x\\cos2x\\sin4x=$ R.H.S."
    ],
    "answer": "$4\\cos x\\cos2x\\sin4x$ for all real $x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.38; also NCERT Miscellaneous Exercise Q5",
    "tags": [
      "Sum to product",
      "Pairing"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-008",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Hard",
    "prompt": "Prove that $\\sin3x+\\sin2x-\\sin x=4\\sin x\\cos\\frac{x}{2}\\cos\\frac{3x}{2}$.",
    "steps": [
      "Group $(\\sin3x-\\sin x)+\\sin2x=2\\cos2x\\sin x+2\\sin x\\cos x$ (using $\\sin2x=2\\sin x\\cos x$).",
      "Take out $2\\sin x$: L.H.S. $=2\\sin x\\,(\\cos2x+\\cos x)$.",
      "Sum-to-product: $\\cos2x+\\cos x=2\\cos\\frac{3x}{2}\\cos\\frac{x}{2}$, so L.H.S. $=4\\sin x\\cos\\frac{x}{2}\\cos\\frac{3x}{2}=$ R.H.S."
    ],
    "answer": "$4\\sin x\\cos\\frac{x}{2}\\cos\\frac{3x}{2}$ for all real $x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.39; also NCERT Miscellaneous Exercise Q7",
    "tags": [
      "Sum to product",
      "Double angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-009",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Hard",
    "prompt": "Prove that $2\\cos\\frac{\\pi}{13}\\cos\\frac{9\\pi}{13}+\\cos\\frac{3\\pi}{13}+\\cos\\frac{5\\pi}{13}=0$.",
    "steps": [
      "Convert the last pair to a product: $\\cos\\frac{3\\pi}{13}+\\cos\\frac{5\\pi}{13}=2\\cos\\frac{4\\pi}{13}\\cos\\frac{\\pi}{13}$.",
      "Take out $2\\cos\\frac{\\pi}{13}$: L.H.S. $=2\\cos\\frac{\\pi}{13}\\left(\\cos\\frac{9\\pi}{13}+\\cos\\frac{4\\pi}{13}\\right)$.",
      "Sum-to-product inside: $\\cos\\frac{9\\pi}{13}+\\cos\\frac{4\\pi}{13}=2\\cos\\frac{\\pi}{2}\\cos\\frac{5\\pi}{26}=0$, since $\\cos\\frac{\\pi}{2}=0$. Hence L.H.S. $=0$."
    ],
    "answer": "$0$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.41; also NCERT Miscellaneous Exercise Q1",
    "tags": [
      "Sum to product",
      "Pairing"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-010",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "If $\\tan\\alpha=\\dfrac{m}{m+1}$ and $\\tan\\beta=\\dfrac{1}{2m+1}$ with $m>0$ and $\\alpha,\\beta$ acute, prove that $\\alpha+\\beta=\\dfrac{\\pi}{4}$.",
    "steps": [
      "Use $\\tan(\\alpha+\\beta)=\\frac{\\tan\\alpha+\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$ and substitute.",
      "Numerator: $\\frac{m}{m+1}+\\frac1{2m+1}=\\frac{2m^2+2m+1}{(m+1)(2m+1)}$. Denominator: $1-\\frac{m}{(m+1)(2m+1)}=\\frac{2m^2+2m+1}{(m+1)(2m+1)}$.",
      "So $\\tan(\\alpha+\\beta)=1$. Since $\\alpha,\\beta$ are acute, $0\u003c\\alpha+\\beta\u003c\\pi$, and with both tangents positive and less than $1$ each angle is below $\\frac{\\pi}{4}$, so $\\alpha+\\beta\u003c\\frac{\\pi}{2}$; hence $\\alpha+\\beta=\\frac{\\pi}{4}$."
    ],
    "answer": "$\\alpha+\\beta=\\dfrac{\\pi}{4}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.42 (slide omits the m>0/acute condition; added here)",
    "tags": [
      "Tan addition",
      "Range check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-011",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Hard",
    "prompt": "If $A+B=\\dfrac{\\pi}{4}$, prove that (a) $(1+\\tan A)(1+\\tan B)=2$ and (b) $(\\cot A-1)(\\cot B-1)=2$.",
    "steps": [
      "$\\tan(A+B)=\\tan\\frac{\\pi}{4}=1$, so $\\frac{\\tan A+\\tan B}{1-\\tan A\\tan B}=1$, giving $\\tan A+\\tan B+\\tan A\\tan B=1$.",
      "(a) $(1+\\tan A)(1+\\tan B)=1+(\\tan A+\\tan B+\\tan A\\tan B)=1+1=2$.",
      "(b) From $\\cot(A+B)=1$: $\\frac{\\cot A\\cot B-1}{\\cot B+\\cot A}=1$, so $\\cot A\\cot B-\\cot A-\\cot B=1$ and $(\\cot A-1)(\\cot B-1)=\\cot A\\cot B-\\cot A-\\cot B+1=2$. || Requires $\\tan A,\\tan B$ defined for (a) and $\\sin A\\sin B\\ne0$ for (b)."
    ],
    "answer": "Both products equal $2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.45 (part (b) marked H.W. on slide)",
    "tags": [
      "Tan addition",
      "Cot addition",
      "Rearranging"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-012",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Hard",
    "prompt": "Prove that $\\sin^2A=\\cos^2(A-B)+\\cos^2B-2\\cos(A-B)\\cos A\\cos B$.",
    "steps": [
      "Expand the compound angle on the R.H.S.: $\\cos(A-B)=\\cos A\\cos B+\\sin A\\sin B$.",
      "R.H.S. $=(\\cos A\\cos B+\\sin A\\sin B)^2+\\cos^2B-2(\\cos A\\cos B+\\sin A\\sin B)\\cos A\\cos B$ || $=\\sin^2A\\sin^2B+\\cos^2B-\\cos^2A\\cos^2B$ after the cross terms cancel.",
      "Write $\\cos^2B-\\cos^2A\\cos^2B=\\cos^2B(1-\\cos^2A)=\\sin^2A\\cos^2B$. Then R.H.S. $=\\sin^2A(\\sin^2B+\\cos^2B)=\\sin^2A=$ L.H.S."
    ],
    "answer": "$\\sin^2A$ for all real $A,B$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.46",
    "tags": [
      "Compound angle",
      "Expansion",
      "Pythagorean identity"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-013",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "Prove that $\\tan8\\theta-\\tan6\\theta-\\tan2\\theta=\\tan8\\theta\\tan6\\theta\\tan2\\theta$.",
    "steps": [
      "Split the biggest angle: $8\\theta=6\\theta+2\\theta$, so $\\tan8\\theta=\\frac{\\tan6\\theta+\\tan2\\theta}{1-\\tan6\\theta\\tan2\\theta}$.",
      "Cross-multiply: $\\tan8\\theta-\\tan8\\theta\\tan6\\theta\\tan2\\theta=\\tan6\\theta+\\tan2\\theta$.",
      "Rearrange: $\\tan8\\theta-\\tan6\\theta-\\tan2\\theta=\\tan8\\theta\\tan6\\theta\\tan2\\theta$. || Requires $\\tan2\\theta,\\tan6\\theta,\\tan8\\theta$ all defined."
    ],
    "answer": "Identity holds where all three tangents are defined",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.47; same method as NCERT Example 14",
    "tags": [
      "Tan addition",
      "Rearranging"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-014",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Hard",
    "prompt": "Prove that $\\cot x\\cot2x-\\cot2x\\cot3x-\\cot3x\\cot x=1$.",
    "steps": [
      "Split $3x=2x+x$ and use $\\cot(2x+x)=\\frac{\\cot2x\\cot x-1}{\\cot x+\\cot2x}$.",
      "Cross-multiply: $\\cot3x\\cot x+\\cot3x\\cot2x=\\cot x\\cot2x-1$.",
      "Rearrange: $\\cot x\\cot2x-\\cot2x\\cot3x-\\cot3x\\cot x=1$. || Requires $\\sin x\\sin2x\\sin3x\\ne0$."
    ],
    "answer": "$1$ (where $\\sin x\\sin2x\\sin3x\\ne0$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.48; also NCERT Exercise 3.3 Q22",
    "tags": [
      "Cot addition",
      "Rearranging"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-015",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "Prove that $\\tan70^\\circ=\\tan20^\\circ+2\\tan50^\\circ$.",
    "steps": [
      "Split $70^\\circ=50^\\circ+20^\\circ$: $\\tan70^\\circ=\\frac{\\tan50^\\circ+\\tan20^\\circ}{1-\\tan50^\\circ\\tan20^\\circ}$.",
      "Cross-multiply: $\\tan70^\\circ-\\tan70^\\circ\\tan50^\\circ\\tan20^\\circ=\\tan50^\\circ+\\tan20^\\circ$.",
      "Now $\\tan70^\\circ\\tan20^\\circ=\\cot20^\\circ\\tan20^\\circ=1$ (allied angle), so $\\tan70^\\circ-\\tan50^\\circ=\\tan50^\\circ+\\tan20^\\circ$, i.e. $\\tan70^\\circ=\\tan20^\\circ+2\\tan50^\\circ$."
    ],
    "answer": "Identity holds",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.49",
    "tags": [
      "Tan addition",
      "Allied angles",
      "Rearranging"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-016",
    "chapter": "Trigonometric Functions",
    "topic": "Multiple angles",
    "level": "Hard",
    "prompt": "Prove that $\\cos6x=32\\cos^6x-48\\cos^4x+18\\cos^2x-1$.",
    "steps": [
      "Nest the double angle: $\\cos6x=\\cos2(3x)=2\\cos^23x-1$.",
      "Use $\\cos3x=4\\cos^3x-3\\cos x$: $\\cos6x=2(4\\cos^3x-3\\cos x)^2-1$.",
      "Expand: $2(16\\cos^6x-24\\cos^4x+9\\cos^2x)-1=32\\cos^6x-48\\cos^4x+18\\cos^2x-1=$ R.H.S."
    ],
    "answer": "$32\\cos^6x-48\\cos^4x+18\\cos^2x-1$ for all real $x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.53; also NCERT Exercise 3.3 Q25",
    "tags": [
      "Double angle",
      "Triple angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-017",
    "chapter": "Trigonometric Functions",
    "topic": "Multiple angles",
    "level": "Hard",
    "prompt": "Prove that $\\tan4x=\\dfrac{4\\tan x(1-\\tan^2x)}{1-6\\tan^2x+\\tan^4x}$.",
    "steps": [
      "Nest the double angle: $\\tan4x=\\tan2(2x)=\\frac{2\\tan2x}{1-\\tan^22x}$, with $\\tan2x=\\frac{2\\tan x}{1-\\tan^2x}$.",
      "Substitute: $\\tan4x=\\frac{2\\cdot\\frac{2\\tan x}{1-\\tan^2x}}{1-\\left(\\frac{2\\tan x}{1-\\tan^2x}\\right)^2}$.",
      "Multiply top and bottom by $(1-\\tan^2x)^2$: numerator $4\\tan x(1-\\tan^2x)$; denominator $(1-\\tan^2x)^2-4\\tan^2x=1-6\\tan^2x+\\tan^4x$. || Requires $\\tan x,\\tan2x,\\tan4x$ defined and the final denominator $\\ne0$."
    ],
    "answer": "$\\dfrac{4\\tan x(1-\\tan^2x)}{1-6\\tan^2x+\\tan^4x}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.54; also NCERT Exercise 3.3 Q23",
    "tags": [
      "Double angle",
      "Tan addition"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-018",
    "chapter": "Trigonometric Functions",
    "topic": "Product to sum",
    "level": "Hard",
    "prompt": "Prove that $\\cos2x\\cos\\frac{x}{2}-\\cos3x\\cos\\frac{9x}{2}=\\sin5x\\sin\\frac{5x}{2}$.",
    "steps": [
      "Multiply and divide by $2$ and use $2\\cos A\\cos B=\\cos(A+B)+\\cos(A-B)$ on each product.",
      "L.H.S. $=\\frac12\\left[\\left(\\cos\\frac{5x}{2}+\\cos\\frac{3x}{2}\\right)-\\left(\\cos\\frac{15x}{2}+\\cos\\frac{3x}{2}\\right)\\right]=\\frac12\\left(\\cos\\frac{5x}{2}-\\cos\\frac{15x}{2}\\right)$.",
      "Sum-to-product: $\\cos\\frac{5x}{2}-\\cos\\frac{15x}{2}=-2\\sin5x\\sin\\left(-\\frac{5x}{2}\\right)=2\\sin5x\\sin\\frac{5x}{2}$, so L.H.S. $=\\sin5x\\sin\\frac{5x}{2}=$ R.H.S."
    ],
    "answer": "$\\sin5x\\sin\\frac{5x}{2}$ for all real $x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.59; also NCERT Example 19",
    "tags": [
      "Product to sum",
      "Sum to product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-019",
    "chapter": "Trigonometric Functions",
    "topic": "Multiple angles",
    "level": "Medium",
    "prompt": "Prove that $\\cos^2x+\\cos^2\\left(x+\\frac{\\pi}{3}\\right)+\\cos^2\\left(x-\\frac{\\pi}{3}\\right)=\\dfrac32$.",
    "steps": [
      "Use $\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}$ on each term.",
      "L.H.S. $=\\frac12\\left[3+\\cos2x+\\cos\\left(2x+\\frac{2\\pi}{3}\\right)+\\cos\\left(2x-\\frac{2\\pi}{3}\\right)\\right]$.",
      "Pair the last two: $\\cos\\left(2x+\\frac{2\\pi}{3}\\right)+\\cos\\left(2x-\\frac{2\\pi}{3}\\right)=2\\cos2x\\cos\\frac{2\\pi}{3}=-\\cos2x$. The $\\cos2x$ terms cancel, leaving $\\frac32$."
    ],
    "answer": "$\\dfrac32$ for all real $x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.60 (NCERT Example 22 is the 2pi/3 variant)",
    "tags": [
      "Double angle",
      "Sum to product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-020",
    "chapter": "Trigonometric Functions",
    "topic": "Product of sines",
    "level": "Hard",
    "prompt": "Prove that $\\sin20^\\circ\\sin40^\\circ\\sin60^\\circ\\sin80^\\circ=\\dfrac{3}{16}$.",
    "steps": [
      "Pair $\\sin40^\\circ\\sin80^\\circ$ with product-to-sum, $2\\sin A\\sin B=\\cos(A-B)-\\cos(A+B)$: $\\sin40^\\circ\\sin80^\\circ=\\frac12(\\cos40^\\circ-\\cos120^\\circ)=\\frac12\\left(\\cos40^\\circ+\\frac12\\right)$.",
      "Multiply by $\\sin20^\\circ$: $\\sin20^\\circ\\sin40^\\circ\\sin80^\\circ=\\frac12\\sin20^\\circ\\cos40^\\circ+\\frac14\\sin20^\\circ$. Product-to-sum again: $\\sin20^\\circ\\cos40^\\circ=\\frac12(\\sin60^\\circ-\\sin20^\\circ)$.",
      "So $\\sin20^\\circ\\sin40^\\circ\\sin80^\\circ=\\frac14(\\sin60^\\circ-\\sin20^\\circ)+\\frac14\\sin20^\\circ=\\frac14\\sin60^\\circ=\\frac{\\sqrt3}{8}$. Multiply by $\\sin60^\\circ=\\frac{\\sqrt3}{2}$: product $=\\frac{\\sqrt3}{8}\\cdot\\frac{\\sqrt3}{2}=\\frac{3}{16}$."
    ],
    "answer": "$\\dfrac{3}{16}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.61 (statement only on slide; route from his product-to-sum formulas, slides pp.25-26)",
    "tags": [
      "Product to sum",
      "Allied angles"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-021",
    "chapter": "Trigonometric Functions",
    "topic": "Half angles",
    "level": "Medium",
    "prompt": "If $\\cos x=-\\dfrac13$ and $x$ lies in quadrant III, find $\\sin\\frac{x}{2}$, $\\cos\\frac{x}{2}$ and $\\tan\\frac{x}{2}$.",
    "steps": [
      "Quadrant first: $\\pi\u003cx\u003c\\frac{3\\pi}{2}$ gives $\\frac{\\pi}{2}\u003c\\frac{x}{2}\u003c\\frac{3\\pi}{4}$, so $\\frac{x}{2}$ is in quadrant II: $\\sin\\frac{x}{2}>0$, $\\cos\\frac{x}{2}\u003c0$, $\\tan\\frac{x}{2}\u003c0$.",
      "$\\sin\\frac{x}{2}=+\\sqrt{\\frac{1-\\cos x}{2}}=\\sqrt{\\frac{1+\\frac13}{2}}=\\sqrt{\\frac23}$.",
      "$\\cos\\frac{x}{2}=-\\sqrt{\\frac{1+\\cos x}{2}}=-\\sqrt{\\frac{1-\\frac13}{2}}=-\\frac1{\\sqrt3}$, and $\\tan\\frac{x}{2}=\\frac{\\sqrt{2/3}}{-1/\\sqrt3}=-\\sqrt2$."
    ],
    "answer": "$\\sin\\frac{x}{2}=\\sqrt{\\frac23},\\ \\cos\\frac{x}{2}=-\\frac1{\\sqrt3},\\ \\tan\\frac{x}{2}=-\\sqrt2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.62 (marked H.W.); also NCERT Miscellaneous Exercise Q9",
    "tags": [
      "Half angle",
      "Quadrant sign"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-022",
    "chapter": "Trigonometric Functions",
    "topic": "Half angles",
    "level": "Hard",
    "prompt": "Show that $\\sqrt{2+\\sqrt{2+\\sqrt{2+2\\cos8\\theta}}}=2\\cos\\theta$ for $0\\le\\theta\\le\\frac{\\pi}{8}$.",
    "steps": [
      "Work from the inside out with $2+2\\cos2\\phi=4\\cos^2\\phi$: $2+2\\cos8\\theta=4\\cos^24\\theta$, and since $0\\le4\\theta\\le\\frac{\\pi}{2}$, $\\sqrt{2+2\\cos8\\theta}=2\\cos4\\theta$.",
      "Next layer: $\\sqrt{2+2\\cos4\\theta}=2\\cos2\\theta$ (as $0\\le2\\theta\\le\\frac{\\pi}{4}$, $\\cos2\\theta\\ge0$).",
      "Outer layer: $\\sqrt{2+2\\cos2\\theta}=2\\cos\\theta$ (as $\\cos\\theta\\ge0$). || The range restriction matters: square roots give absolute values, so the identity as printed without a range is false for e.g. $\\theta=\\pi$."
    ],
    "answer": "$2\\cos\\theta$ for $0\\le\\theta\\le\\frac{\\pi}{8}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.69 (slide omits the range restriction; added here)",
    "tags": [
      "Half angle",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-023",
    "chapter": "Trigonometric Functions",
    "topic": "Multiple angles",
    "level": "Hard",
    "prompt": "Prove that $\\dfrac{\\sec8\\theta-1}{\\sec4\\theta-1}=\\dfrac{\\tan8\\theta}{\\tan2\\theta}$.",
    "steps": [
      "Write $\\sec\\phi-1=\\frac{1-\\cos\\phi}{\\cos\\phi}=\\frac{2\\sin^2\\frac{\\phi}{2}}{\\cos\\phi}$ for $\\phi=8\\theta$ and $\\phi=4\\theta$.",
      "L.H.S. $=\\frac{2\\sin^24\\theta/\\cos8\\theta}{2\\sin^22\\theta/\\cos4\\theta}=\\frac{\\sin^24\\theta\\cos4\\theta}{\\cos8\\theta\\sin^22\\theta}=\\frac{4\\cos^22\\theta\\cos4\\theta}{\\cos8\\theta}$ using $\\sin4\\theta=2\\sin2\\theta\\cos2\\theta$.",
      "R.H.S. $=\\frac{\\sin8\\theta\\cos2\\theta}{\\cos8\\theta\\sin2\\theta}=\\frac{4\\sin2\\theta\\cos2\\theta\\cos4\\theta\\cos2\\theta}{\\cos8\\theta\\sin2\\theta}=\\frac{4\\cos^22\\theta\\cos4\\theta}{\\cos8\\theta}=$ L.H.S. || Requires $\\cos8\\theta,\\cos4\\theta,\\cos2\\theta\\ne0$, $\\cos4\\theta\\ne1$ and $\\sin2\\theta\\ne0$."
    ],
    "answer": "Identity holds where both sides are defined",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.70 (statement only on slide)",
    "tags": [
      "Double angle",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-024",
    "chapter": "Trigonometric Functions",
    "topic": "Triple angle",
    "level": "Hard",
    "prompt": "Prove that $\\cos A\\cos(60^\\circ-A)\\cos(60^\\circ+A)=\\dfrac14\\cos3A$.",
    "steps": [
      "Pair the last two factors with $2\\cos X\\cos Y=\\cos(X+Y)+\\cos(X-Y)$: $\\cos(60^\\circ-A)\\cos(60^\\circ+A)=\\frac12(\\cos120^\\circ+\\cos2A)=\\frac12\\left(\\cos2A-\\frac12\\right)$.",
      "L.H.S. $=\\frac12\\cos A\\cos2A-\\frac14\\cos A$.",
      "Product-to-sum again: $\\cos A\\cos2A=\\frac12(\\cos3A+\\cos A)$, so L.H.S. $=\\frac14(\\cos3A+\\cos A)-\\frac14\\cos A=\\frac14\\cos3A=$ R.H.S."
    ],
    "answer": "$\\dfrac14\\cos3A$ for all real $A$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.71 (statement only on slide)",
    "tags": [
      "Product to sum",
      "Triple angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-025",
    "chapter": "Trigonometric Functions",
    "topic": "Triple angle",
    "level": "Hard",
    "prompt": "Prove that $\\cos^3A+\\cos^3(120^\\circ+A)+\\cos^3(240^\\circ+A)=\\dfrac34\\cos3A$.",
    "steps": [
      "Use $\\cos^3\\theta=\\frac{\\cos3\\theta+3\\cos\\theta}{4}$ (from $\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta$) on each term.",
      "L.H.S. $=\\frac14\\left[\\cos3A+\\cos(360^\\circ+3A)+\\cos(720^\\circ+3A)\\right]+\\frac34\\left[\\cos A+\\cos(120^\\circ+A)+\\cos(240^\\circ+A)\\right]$.",
      "The first bracket is $3\\cos3A$. The second is $0$: $\\cos(120^\\circ+A)+\\cos(240^\\circ+A)=2\\cos(180^\\circ+A)\\cos60^\\circ=-\\cos A$. Hence L.H.S. $=\\frac34\\cos3A$."
    ],
    "answer": "$\\dfrac34\\cos3A$ for all real $A$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.72",
    "tags": [
      "Triple angle",
      "Sum to product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-026",
    "chapter": "Trigonometric Functions",
    "topic": "Product of cosines",
    "level": "Hard",
    "prompt": "Find the value of $\\cos\\frac{\\pi}{5}\\cos\\frac{2\\pi}{5}\\cos\\frac{4\\pi}{5}\\cos\\frac{8\\pi}{5}$.",
    "steps": [
      "Multiply and divide by $2\\sin\\frac{\\pi}{5}$ and double repeatedly with $2\\sin\\theta\\cos\\theta=\\sin2\\theta$: $2\\sin\\frac{\\pi}{5}\\cos\\frac{\\pi}{5}=\\sin\\frac{2\\pi}{5}$, then $2\\sin\\frac{2\\pi}{5}\\cos\\frac{2\\pi}{5}=\\sin\\frac{4\\pi}{5}$, and so on.",
      "After four doublings the numerator becomes $\\sin\\frac{16\\pi}{5}$ with denominator $16\\sin\\frac{\\pi}{5}$: product $=\\frac{\\sin\\frac{16\\pi}{5}}{16\\sin\\frac{\\pi}{5}}$.",
      "$\\sin\\frac{16\\pi}{5}=\\sin\\left(\\frac{16\\pi}{5}-2\\pi\\right)=\\sin\\frac{6\\pi}{5}=-\\sin\\frac{\\pi}{5}$, so the product is $-\\frac1{16}$."
    ],
    "answer": "$-\\dfrac1{16}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.73 (statement only on slide)",
    "tags": [
      "Double angle",
      "Allied angles"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-027",
    "chapter": "Trigonometric Functions",
    "topic": "Half angles",
    "level": "Medium",
    "prompt": "Find the value of $\\left(1+\\cos\\frac{\\pi}{8}\\right)\\left(1+\\cos\\frac{3\\pi}{8}\\right)\\left(1+\\cos\\frac{5\\pi}{8}\\right)\\left(1+\\cos\\frac{7\\pi}{8}\\right)$.",
    "steps": [
      "Pair supplementary angles: $\\cos\\frac{7\\pi}{8}=-\\cos\\frac{\\pi}{8}$ and $\\cos\\frac{5\\pi}{8}=-\\cos\\frac{3\\pi}{8}$ (allied angles).",
      "Product $=\\left(1-\\cos^2\\frac{\\pi}{8}\\right)\\left(1-\\cos^2\\frac{3\\pi}{8}\\right)=\\sin^2\\frac{\\pi}{8}\\sin^2\\frac{3\\pi}{8}$.",
      "$\\sin\\frac{\\pi}{8}\\sin\\frac{3\\pi}{8}=\\frac12\\left(\\cos\\frac{\\pi}{4}-\\cos\\frac{\\pi}{2}\\right)=\\frac{\\sqrt2}{4}$ by product-to-sum, so the value is $\\left(\\frac{\\sqrt2}{4}\\right)^2=\\frac18$."
    ],
    "answer": "$\\dfrac18$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Slide p.74 (board working there has a half-angle slip; see evidence file)",
    "tags": [
      "Allied angles",
      "Product to sum"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-028",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "Prove that $(\\sin3x+\\sin x)\\sin x+(\\cos3x-\\cos x)\\cos x=0$.",
    "steps": [
      "Sum-to-product: $\\sin3x+\\sin x=2\\sin2x\\cos x$ and $\\cos3x-\\cos x=-2\\sin2x\\sin x$.",
      "L.H.S. $=2\\sin2x\\cos x\\sin x-2\\sin2x\\sin x\\cos x$.",
      "The two terms are identical, so L.H.S. $=0$."
    ],
    "answer": "$0$ for all real $x$",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q2",
    "tags": [
      "Sum to product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-029",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Hard",
    "prompt": "Prove that $\\dfrac{(\\sin7x+\\sin5x)+(\\sin9x+\\sin3x)}{(\\cos7x+\\cos5x)+(\\cos9x+\\cos3x)}=\\tan6x$.",
    "steps": [
      "Pair around $6x$: $\\sin7x+\\sin5x=2\\sin6x\\cos x$, $\\sin9x+\\sin3x=2\\sin6x\\cos3x$; similarly $\\cos7x+\\cos5x=2\\cos6x\\cos x$, $\\cos9x+\\cos3x=2\\cos6x\\cos3x$.",
      "L.H.S. $=\\frac{2\\sin6x(\\cos x+\\cos3x)}{2\\cos6x(\\cos x+\\cos3x)}$.",
      "Cancel $2(\\cos x+\\cos3x)$ (if zero, the original denominator is zero): L.H.S. $=\\tan6x$."
    ],
    "answer": "$\\tan6x$ (denominator $\\ne0$)",
    "source": "NCERT Class 11 Mathematics",
    "sourceRef": "Miscellaneous Exercise Q6",
    "tags": [
      "Sum to product",
      "Pairing",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-030",
    "chapter": "Trigonometric Functions",
    "topic": "Pythagorean identities",
    "level": "Medium",
    "prompt": "Prove that $\\dfrac{\\tan A+\\sec A-1}{\\tan A-\\sec A+1}=\\dfrac{1+\\sin A}{\\cos A}$.",
    "steps": [
      "Replace the $1$ in the numerator using $\\sec^2A-\\tan^2A=1$: $\\tan A+\\sec A-1=(\\tan A+\\sec A)-(\\sec A+\\tan A)(\\sec A-\\tan A)$.",
      "Factorise: numerator $=(\\tan A+\\sec A)(1-\\sec A+\\tan A)$, and the second factor is exactly the denominator.",
      "Cancel it (non-zero where the L.H.S. is defined): L.H.S. $=\\tan A+\\sec A=\\frac{\\sin A+1}{\\cos A}=$ R.H.S. || Requires $\\cos A\\ne0$ and $\\tan A-\\sec A+1\\ne0$."
    ],
    "answer": "$\\dfrac{1+\\sin A}{\\cos A}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Type Q1",
    "tags": [
      "Factorising",
      "Pythagorean identity",
      "Domain check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-031",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Hard",
    "prompt": "If $m\\sin\\theta=n\\sin(\\theta+2\\alpha)$, prove that $\\tan(\\theta+\\alpha)\\cot\\alpha=\\dfrac{m+n}{m-n}$.",
    "steps": [
      "Write $\\frac{\\sin(\\theta+2\\alpha)}{\\sin\\theta}=\\frac{m}{n}$ and apply componendo and dividendo: $\\frac{\\sin(\\theta+2\\alpha)+\\sin\\theta}{\\sin(\\theta+2\\alpha)-\\sin\\theta}=\\frac{m+n}{m-n}$.",
      "Sum-to-product: numerator $=2\\sin(\\theta+\\alpha)\\cos\\alpha$ and denominator $=2\\cos(\\theta+\\alpha)\\sin\\alpha$.",
      "L.H.S. $=\\frac{\\sin(\\theta+\\alpha)\\cos\\alpha}{\\cos(\\theta+\\alpha)\\sin\\alpha}=\\tan(\\theta+\\alpha)\\cot\\alpha=\\frac{m+n}{m-n}$. || Requires $n\\ne0$, $m\\ne n$, $\\sin\\theta\\ne0$, $\\sin\\alpha\\ne0$ and $\\cos(\\theta+\\alpha)\\ne0$."
    ],
    "answer": "$\\tan(\\theta+\\alpha)\\cot\\alpha=\\dfrac{m+n}{m-n}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Type Q3",
    "tags": [
      "Componendo and dividendo",
      "Sum to product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-032",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Hard",
    "prompt": "If $\\cos(\\alpha+\\beta)=\\dfrac45$ and $\\sin(\\alpha-\\beta)=\\dfrac5{13}$, where $\\alpha$ and $\\beta$ lie between $0$ and $\\dfrac{\\pi}{4}$, find $\\tan2\\alpha$.",
    "steps": [
      "Ranges first: $0\u003c\\alpha+\\beta\u003c\\frac{\\pi}{2}$ so $\\sin(\\alpha+\\beta)=+\\frac35$; $-\\frac{\\pi}{4}\u003c\\alpha-\\beta\u003c\\frac{\\pi}{4}$ so $\\cos(\\alpha-\\beta)=+\\frac{12}{13}$.",
      "Hence $\\tan(\\alpha+\\beta)=\\frac34$ and $\\tan(\\alpha-\\beta)=\\frac5{12}$.",
      "$2\\alpha=(\\alpha+\\beta)+(\\alpha-\\beta)$, so $\\tan2\\alpha=\\frac{\\frac34+\\frac5{12}}{1-\\frac34\\cdot\\frac5{12}}=\\frac{14/12}{33/48}=\\frac{56}{33}$."
    ],
    "answer": "$\\tan2\\alpha=\\dfrac{56}{33}$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Short Answer Type Q4",
    "tags": [
      "Compound angle",
      "Quadrant sign",
      "Range check"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-033",
    "chapter": "Trigonometric Functions",
    "topic": "Allied angles",
    "level": "Medium",
    "prompt": "Find the value of $3\\left[\\sin^4\\left(\\frac{3\\pi}{2}-\\alpha\\right)+\\sin^4(3\\pi+\\alpha)\\right]-2\\left[\\sin^6\\left(\\frac{\\pi}{2}+\\alpha\\right)+\\sin^6(5\\pi-\\alpha)\\right]$.",
    "steps": [
      "Allied angles first (odd multiple of $\\frac{\\pi}{2}$ changes function; sign disappears under even powers): the expression is $3(\\cos^4\\alpha+\\sin^4\\alpha)-2(\\cos^6\\alpha+\\sin^6\\alpha)$.",
      "With $s=\\sin^2\\alpha$, $c=\\cos^2\\alpha$, $s+c=1$: $\\sin^4\\alpha+\\cos^4\\alpha=1-2sc$ and $\\sin^6\\alpha+\\cos^6\\alpha=1-3sc$.",
      "Value $=3(1-2sc)-2(1-3sc)=3-6sc-2+6sc=1$."
    ],
    "answer": "$1$ for all real $\\alpha$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Long Answer Type Q22",
    "tags": [
      "Allied angles",
      "Pythagorean identity"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-034",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Hard",
    "prompt": "If $\\sin(\\theta+\\alpha)=a$ and $\\sin(\\theta+\\beta)=b$, prove that $\\cos2(\\alpha-\\beta)-4ab\\cos(\\alpha-\\beta)=1-2a^2-2b^2$.",
    "steps": [
      "$\\cos(\\alpha-\\beta)=\\cos[(\\theta+\\alpha)-(\\theta+\\beta)]=\\cos(\\theta+\\alpha)\\cos(\\theta+\\beta)+\\sin(\\theta+\\alpha)\\sin(\\theta+\\beta)=\\cos(\\theta+\\alpha)\\cos(\\theta+\\beta)+ab$.",
      "So $\\cos(\\alpha-\\beta)-ab=\\cos(\\theta+\\alpha)\\cos(\\theta+\\beta)$. Square both sides and use $\\cos^2=1-\\sin^2$: $(\\cos(\\alpha-\\beta)-ab)^2=(1-a^2)(1-b^2)$.",
      "Expand: $\\cos^2(\\alpha-\\beta)-2ab\\cos(\\alpha-\\beta)=1-a^2-b^2$. Double it and use $\\cos2\\phi=2\\cos^2\\phi-1$ with $\\phi=\\alpha-\\beta$: $\\cos2(\\alpha-\\beta)-4ab\\cos(\\alpha-\\beta)=1-2a^2-2b^2$."
    ],
    "answer": "Identity holds for all real $\\theta,\\alpha,\\beta$",
    "source": "NCERT Exemplar Class 11 Mathematics",
    "sourceRef": "Long Answer Type Q20",
    "tags": [
      "Compound angle",
      "Squaring",
      "Double angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-035",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "If $\\cos\\alpha=\\dfrac{13}{14}$ and $\\cos\\beta=\\dfrac17$, where $\\alpha$ and $\\beta$ are acute angles, show that $\\beta-\\alpha=\\dfrac{\\pi}{3}$.",
    "steps": [
      "$P$-$B$-$H$ triangles: $\\sin\\alpha=\\dfrac{\\sqrt{14^2-13^2}}{14}=\\dfrac{3\\sqrt3}{14}$ and $\\sin\\beta=\\dfrac{\\sqrt{7^2-1^2}}{7}=\\dfrac{\\sqrt{48}}{7}=\\dfrac{4\\sqrt3}{7}$.",
      "$\\cos(\\beta-\\alpha)=\\cos\\beta\\cos\\alpha+\\sin\\beta\\sin\\alpha=\\dfrac17\\cdot\\dfrac{13}{14}+\\dfrac{4\\sqrt3}{7}\\cdot\\dfrac{3\\sqrt3}{14}=\\dfrac{13+36}{98}=\\dfrac12$.",
      "$\\alpha,\\beta$ acute with $\\cos\\beta\u003c\\cos\\alpha$ gives $\\beta>\\alpha$, so $0\u003c\\beta-\\alpha\u003c\\dfrac{\\pi}{2}$ and therefore $\\beta-\\alpha=\\dfrac{\\pi}{3}$."
    ],
    "answer": "$\\beta-\\alpha=\\dfrac{\\pi}{3}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.32 (slide states alpha-beta=pi/3, false since beta>alpha; corrected to beta-alpha)",
    "tags": [
      "Compound angles",
      "P-B-H triangle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-036",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Medium",
    "prompt": "Prove that $(\\cos x-\\cos y)^2+(\\sin x-\\sin y)^2=4\\sin^2\\dfrac{x-y}{2}$.",
    "steps": [
      "Sum to product: $\\cos x-\\cos y=-2\\sin\\dfrac{x+y}{2}\\sin\\dfrac{x-y}{2}$ and $\\sin x-\\sin y=2\\cos\\dfrac{x+y}{2}\\sin\\dfrac{x-y}{2}$.",
      "L.H.S. $=4\\sin^2\\dfrac{x+y}{2}\\sin^2\\dfrac{x-y}{2}+4\\cos^2\\dfrac{x+y}{2}\\sin^2\\dfrac{x-y}{2}$.",
      "Factor $4\\sin^2\\dfrac{x-y}{2}$: L.H.S. $=4\\sin^2\\dfrac{x-y}{2}\\left(\\sin^2\\dfrac{x+y}{2}+\\cos^2\\dfrac{x+y}{2}\\right)=4\\sin^2\\dfrac{x-y}{2}=$ R.H.S."
    ],
    "answer": "$4\\sin^2\\dfrac{x-y}{2}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.37; also NCERT Miscellaneous Exercise Q4 (board final line corrected)",
    "tags": [
      "Sum to product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-037",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Medium",
    "prompt": "Prove that $\\sin^26x-\\sin^24x=\\sin2x\\sin10x$.",
    "steps": [
      "Factorise: $\\sin^26x-\\sin^24x=(\\sin6x-\\sin4x)(\\sin6x+\\sin4x)$.",
      "Sum to product gives $(2\\cos5x\\sin x)(2\\sin5x\\cos x)=4(\\sin x\\cos x)(\\sin5x\\cos5x)$.",
      "Using $\\sin2\\theta=2\\sin\\theta\\cos\\theta$ twice: $=(2\\sin x\\cos x)(2\\sin5x\\cos5x)=\\sin2x\\sin10x=$ R.H.S."
    ],
    "answer": "$\\sin2x\\sin10x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.40",
    "tags": [
      "Sum to product",
      "Double angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-038",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Medium",
    "prompt": "Prove that $\\sin2x+2\\sin4x+\\sin6x=4\\cos^2x\\sin4x$.",
    "steps": [
      "Pair the outer terms around the middle angle: $(\\sin6x+\\sin2x)+2\\sin4x$.",
      "$\\sin6x+\\sin2x=2\\sin4x\\cos2x$, so L.H.S. $=2\\sin4x\\cos2x+2\\sin4x=2\\sin4x(\\cos2x+1)$.",
      "$\\cos2x+1=2\\cos^2x$, hence L.H.S. $=4\\cos^2x\\sin4x=$ R.H.S."
    ],
    "answer": "$4\\cos^2x\\sin4x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.43",
    "tags": [
      "Sum to product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-039",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Medium",
    "prompt": "Prove that $\\cos^22x-\\cos^26x=\\sin4x\\sin8x$.",
    "steps": [
      "$\\cos^22x-\\cos^26x=(1-\\sin^22x)-(1-\\sin^26x)=\\sin^26x-\\sin^22x=(\\sin6x-\\sin2x)(\\sin6x+\\sin2x)=(2\\cos4x\\sin2x)(2\\sin4x\\cos2x)=4\\sin2x\\cos2x\\sin4x\\cos4x=\\sin4x\\sin8x=$ R.H.S."
    ],
    "answer": "$\\sin4x\\sin8x$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.44 (marked H.W.)",
    "tags": [
      "Sum to product",
      "Double angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-040",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "Prove that $\\dfrac{\\cos11^\\circ+\\sin11^\\circ}{\\cos11^\\circ-\\sin11^\\circ}=\\tan56^\\circ$.",
    "steps": [
      "Ushank starts from the R.H.S.: $\\tan56^\\circ=\\tan(45^\\circ+11^\\circ)=\\dfrac{\\tan45^\\circ+\\tan11^\\circ}{1-\\tan45^\\circ\\tan11^\\circ}$.",
      "$=\\dfrac{1+\\dfrac{\\sin11^\\circ}{\\cos11^\\circ}}{1-\\dfrac{\\sin11^\\circ}{\\cos11^\\circ}}=\\dfrac{\\cos11^\\circ+\\sin11^\\circ}{\\cos11^\\circ-\\sin11^\\circ}=$ L.H.S."
    ],
    "answer": "$\\tan56^\\circ$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.50",
    "tags": [
      "Compound angles"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-041",
    "chapter": "Trigonometric Functions",
    "topic": "Multiple angles",
    "level": "Hard",
    "prompt": "Prove that $\\cos5A=16\\cos^5A-20\\cos^3A+5\\cos A$.",
    "steps": [
      "Split $5A=3A+2A$: $\\cos5A=\\cos3A\\cos2A-\\sin3A\\sin2A$.",
      "Use $\\cos3A=4\\cos^3A-3\\cos A$, $\\cos2A=2\\cos^2A-1$, $\\sin3A=3\\sin A-4\\sin^3A$, $\\sin2A=2\\sin A\\cos A$.",
      "$\\cos5A=(4\\cos^3A-3\\cos A)(2\\cos^2A-1)-(3\\sin A-4\\sin^3A)(2\\sin A\\cos A)=8\\cos^5A-10\\cos^3A+3\\cos A-6\\sin^2A\\cos A+8\\sin^4A\\cos A$.",
      "Replace $\\sin^2A=1-\\cos^2A$: $-6(1-\\cos^2A)\\cos A+8(1-\\cos^2A)^2\\cos A=8\\cos^5A-10\\cos^3A+2\\cos A$, and adding gives $16\\cos^5A-20\\cos^3A+5\\cos A=$ R.H.S."
    ],
    "answer": "$16\\cos^5A-20\\cos^3A+5\\cos A$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.55",
    "tags": [
      "Multiple angles",
      "Triple angle"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-042",
    "chapter": "Trigonometric Functions",
    "topic": "Half angles",
    "level": "Medium",
    "prompt": "If $\\tan x=-\\dfrac43$ and $x$ lies in quadrant II, find $\\sin\\dfrac{x}{2}$, $\\cos\\dfrac{x}{2}$ and $\\tan\\dfrac{x}{2}$.",
    "steps": [
      "$P$-$B$-$H$ triangle: $\\dfrac{P}{B}=\\dfrac43$ gives $P=4$, $B=3$, $H=5$, and quadrant II gives $\\cos x=-\\dfrac35$. || $\\dfrac{\\pi}{2}\u003cx\u003c\\pi$ gives $\\dfrac{\\pi}{4}\u003c\\dfrac{x}{2}\u003c\\dfrac{\\pi}{2}$, so all three half-angle values are positive.",
      "$\\sin\\dfrac{x}{2}=+\\sqrt{\\dfrac{1-\\cos x}{2}}=\\sqrt{\\dfrac{1+\\frac35}{2}}=\\sqrt{\\dfrac45}=\\dfrac2{\\sqrt5}$.",
      "$\\cos\\dfrac{x}{2}=+\\sqrt{\\dfrac{1+\\cos x}{2}}=\\sqrt{\\dfrac{1-\\frac35}{2}}=\\dfrac1{\\sqrt5}$, and $\\tan\\dfrac{x}{2}=\\dfrac{2/\\sqrt5}{1/\\sqrt5}=2$."
    ],
    "answer": "$\\sin\\dfrac{x}{2}=\\dfrac2{\\sqrt5},\\ \\cos\\dfrac{x}{2}=\\dfrac1{\\sqrt5},\\ \\tan\\dfrac{x}{2}=2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.57",
    "tags": [
      "Half angle",
      "Quadrant sign"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-043",
    "chapter": "Trigonometric Functions",
    "topic": "Product of cosines",
    "level": "Medium",
    "prompt": "Prove that $\\cos20^\\circ\\cos40^\\circ\\cos60^\\circ\\cos80^\\circ=\\dfrac1{16}$.",
    "steps": [
      "$\\cos60^\\circ=\\dfrac12$. Multiply and divide the rest by $2\\sin20^\\circ$ and repeatedly use $2\\sin\\theta\\cos\\theta=\\sin2\\theta$.",
      "$\\cos20^\\circ\\cos40^\\circ\\cos80^\\circ=\\dfrac{2\\sin20^\\circ\\cos20^\\circ\\cos40^\\circ\\cos80^\\circ}{2\\sin20^\\circ}=\\dfrac{\\sin40^\\circ\\cos40^\\circ\\cos80^\\circ}{2\\sin20^\\circ}=\\dfrac{\\sin80^\\circ\\cos80^\\circ}{4\\sin20^\\circ}=\\dfrac{\\sin160^\\circ}{8\\sin20^\\circ}=\\dfrac18$, since $\\sin160^\\circ=\\sin20^\\circ$.",
      "Multiplying by $\\cos60^\\circ=\\dfrac12$ gives $\\dfrac1{16}$."
    ],
    "answer": "$\\dfrac1{16}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.66 (statement-only slide; route from Ushank formula slides pp.24-26)",
    "tags": [
      "Product doubling"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-044",
    "chapter": "Trigonometric Functions",
    "topic": "Product of sines",
    "level": "Medium",
    "prompt": "Prove that $\\sin10^\\circ\\sin30^\\circ\\sin50^\\circ\\sin70^\\circ=\\dfrac1{16}$.",
    "steps": [
      "$\\sin30^\\circ=\\dfrac12$, and $\\sin50^\\circ=\\cos40^\\circ$, $\\sin70^\\circ=\\cos20^\\circ$, so it is enough to evaluate $\\sin10^\\circ\\cos20^\\circ\\cos40^\\circ$.",
      "Multiply and divide by $2\\cos10^\\circ$: $\\sin10^\\circ\\cos20^\\circ\\cos40^\\circ=\\dfrac{2\\sin10^\\circ\\cos10^\\circ\\cos20^\\circ\\cos40^\\circ}{2\\cos10^\\circ}=\\dfrac{\\sin20^\\circ\\cos20^\\circ\\cos40^\\circ}{2\\cos10^\\circ}=\\dfrac{\\sin40^\\circ\\cos40^\\circ}{4\\cos10^\\circ}=\\dfrac{\\sin80^\\circ}{8\\cos10^\\circ}=\\dfrac18$, since $\\sin80^\\circ=\\cos10^\\circ$.",
      "Multiplying by $\\sin30^\\circ=\\dfrac12$ gives $\\dfrac1{16}$."
    ],
    "answer": "$\\dfrac1{16}$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.67 (statement-only slide; route from Ushank formula slides pp.24-26)",
    "tags": [
      "Product doubling",
      "Allied angles"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-045",
    "chapter": "Trigonometric Functions",
    "topic": "Product of tangents",
    "level": "Hard",
    "prompt": "Prove that $\\tan20^\\circ\\tan40^\\circ\\tan80^\\circ=\\tan60^\\circ$.",
    "steps": [
      "Write the product as $\\dfrac{\\sin20^\\circ\\sin40^\\circ\\sin80^\\circ}{\\cos20^\\circ\\cos40^\\circ\\cos80^\\circ}$ and evaluate top and bottom by Ushank's doubling trick $2\\sin\\theta\\cos\\theta=\\sin2\\theta$.",
      "Denominator: $\\cos20^\\circ\\cos40^\\circ\\cos80^\\circ=\\dfrac{2\\sin20^\\circ\\cos20^\\circ\\cos40^\\circ\\cos80^\\circ}{2\\sin20^\\circ}=\\dfrac{\\sin160^\\circ}{8\\sin20^\\circ}=\\dfrac18$.",
      "Numerator: from Ushank slide p.61, $\\sin20^\\circ\\sin40^\\circ\\sin60^\\circ\\sin80^\\circ=\\dfrac3{16}$ and $\\sin60^\\circ=\\dfrac{\\sqrt3}{2}$, so $\\sin20^\\circ\\sin40^\\circ\\sin80^\\circ=\\dfrac{3/16}{\\sqrt3/2}=\\dfrac{\\sqrt3}{8}$.",
      "Hence $\\tan20^\\circ\\tan40^\\circ\\tan80^\\circ=\\dfrac{\\sqrt3/8}{1/8}=\\sqrt3=\\tan60^\\circ$."
    ],
    "answer": "$\\tan60^\\circ=\\sqrt3$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.68 (statement-only slide; route from Ushank formula slides pp.24-26 and p.61)",
    "tags": [
      "Product doubling"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-046",
    "chapter": "Trigonometric Functions",
    "topic": "Trigonometric functions",
    "level": "Medium",
    "prompt": "If $\\cos x=-\\dfrac12$ and $x$ lies in quadrant III, find the values of the other five trigonometric functions.",
    "steps": [
      "Ushank's $P$-$B$-$H$ method: $\\dfrac{B}{H}=\\dfrac12$, so $B=k$, $H=2k$ and $P=\\sqrt{H^2-B^2}=\\sqrt{3}k$. || Quadrant III: only $\\tan x$ and $\\cot x$ are positive.",
      "$\\sin x=-\\dfrac{\\sqrt3}{2}$, $\\tan x=\\sqrt3$, $\\cot x=\\dfrac1{\\sqrt3}$.",
      "$\\operatorname{cosec}x=-\\dfrac2{\\sqrt3}$, $\\sec x=-2$."
    ],
    "answer": "$\\sin x=-\\dfrac{\\sqrt3}{2},\\ \\tan x=\\sqrt3,\\ \\cot x=\\dfrac1{\\sqrt3},\\ \\operatorname{cosec}x=-\\dfrac2{\\sqrt3},\\ \\sec x=-2$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.14 (board signs of sec x,cot x corrected)",
    "tags": [
      "Other five functions",
      "Quadrant sign"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-047",
    "chapter": "Trigonometric Functions",
    "topic": "Trigonometric functions",
    "level": "Medium",
    "prompt": "If $\\cot x=-\\dfrac43$ and $x$ lies in quadrant IV, find the values of the other five trigonometric functions.",
    "steps": [
      "$\\dfrac{B}{P}=\\dfrac43$, so $B=4k$, $P=3k$ and $H=5k$. || Quadrant IV: only $\\cos x$ and $\\sec x$ are positive.",
      "$\\sin x=-\\dfrac35$, $\\cos x=\\dfrac45$, $\\tan x=-\\dfrac34$.",
      "$\\operatorname{cosec}x=-\\dfrac53$, $\\sec x=\\dfrac54$."
    ],
    "answer": "$\\sin x=-\\dfrac35,\\ \\cos x=\\dfrac45,\\ \\tan x=-\\dfrac34,\\ \\operatorname{cosec}x=-\\dfrac53,\\ \\sec x=\\dfrac54$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.15 (board quadrant signs corrected)",
    "tags": [
      "Other five functions",
      "Quadrant sign"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-048",
    "chapter": "Trigonometric Functions",
    "topic": "Allied angles",
    "level": "Medium",
    "prompt": "Prove that $\\dfrac{\\cos(\\pi+x)\\cos(-x)}{\\sin(\\pi-x)\\cos\\left(\\dfrac{\\pi}{2}+x\\right)}=\\cot^2x$.",
    "steps": [
      "Allied angles: $\\cos(\\pi+x)=-\\cos x$, $\\cos(-x)=\\cos x$, $\\sin(\\pi-x)=\\sin x$, $\\cos\\left(\\dfrac{\\pi}{2}+x\\right)=-\\sin x$.",
      "L.H.S. $=\\dfrac{(-\\cos x)(\\cos x)}{(\\sin x)(-\\sin x)}=\\dfrac{\\cos^2x}{\\sin^2x}=\\cot^2x=$ R.H.S."
    ],
    "answer": "$\\cot^2x$ (where $\\sin x\\ne0$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.22",
    "tags": [
      "Allied angles"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-049",
    "chapter": "Trigonometric Functions",
    "topic": "Sum to product",
    "level": "Medium",
    "prompt": "Prove that $\\dfrac{\\sin5x+\\sin3x}{\\cos5x+\\cos3x}=\\tan4x$.",
    "steps": [
      "Sum to product: $\\sin5x+\\sin3x=2\\sin4x\\cos x$ and $\\cos5x+\\cos3x=2\\cos4x\\cos x$.",
      "L.H.S. $=\\dfrac{2\\sin4x\\cos x}{2\\cos4x\\cos x}=\\tan4x=$ R.H.S."
    ],
    "answer": "$\\tan4x$ (where $\\cos x\\cos4x\\ne0$)",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.35",
    "tags": [
      "Sum to product"
    ],
    "subject": "Mathematics"
  },
  {
    "id": "math-trigonometric-functions-050",
    "chapter": "Trigonometric Functions",
    "topic": "Compound angles",
    "level": "Medium",
    "prompt": "Prove that $\\tan15^\\circ+\\tan30^\\circ+\\tan15^\\circ\\tan30^\\circ=1$.",
    "steps": [
      "$\\tan45^\\circ=\\tan(30^\\circ+15^\\circ)=\\dfrac{\\tan30^\\circ+\\tan15^\\circ}{1-\\tan30^\\circ\\tan15^\\circ}$.",
      "Since $\\tan45^\\circ=1$, $\\tan15^\\circ+\\tan30^\\circ=1-\\tan15^\\circ\\tan30^\\circ$, i.e. $\\tan15^\\circ+\\tan30^\\circ+\\tan15^\\circ\\tan30^\\circ=1$."
    ],
    "answer": "$1$",
    "source": "Ushank Sir Super One Shot",
    "sourceRef": "Ushank slide p.51",
    "tags": [
      "Compound angles"
    ],
    "subject": "Mathematics"
  }
]