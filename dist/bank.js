const bank=[
  {
    "id": "math-3d-geometry-001",
    "chapter": "Introduction to 3D Geometry",
    "topic": "Collinearity by distance",
    "level": "Medium",
    "prompt": "Show that the points $(-2,3,5)$, $(1,2,3)$ and $(7,0,-1)$ are collinear.",
    "formula": "$PQ=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$",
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
    "formula": "$PQ=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$",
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
    "formula": "$PQ=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$",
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
    "formula": "$PA=PB$ for $P(x,y,z)$",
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
    "formula": "$PA+PB=10$ for $P(x,y,z)$",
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
    "formula": "Midpoint of $PQ$: $\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2},\\frac{z_1+z_2}{2}\\right)$",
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
    "formula": "Midpoint formula, then the distance formula",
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
    "formula": "$PA^2+PB^2=k^2$ for $P(x,y,z)$",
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
    "formula": "$PQ=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$",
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
    "formula": "Midpoint formula and centroid $\\left(\\frac{x_1+x_2+x_3}{3},\\frac{y_1+y_2+y_3}{3},\\frac{z_1+z_2+z_3}{3}\\right)$",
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
    "id": "math-conic-sections-001",
    "chapter": "Conic Sections",
    "topic": "Circle",
    "level": "Medium",
    "prompt": "Find the equation of the circle passing through the points $(4,1)$ and $(6,5)$ and whose centre is on the line $4x+y=16$.",
    "formula": "$(x-h)^2+(y-k)^2=r^2$",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "$\\frac{2b^2}{a}$",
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
    "formula": "$\\cos^2\\theta+\\sin^2\\theta=1$",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "formula": "",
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
    "id": "math-straight-lines-001",
    "chapter": "Straight Lines",
    "topic": "Angle between two lines",
    "level": "Medium",
    "prompt": "The slope of a line is double the slope of another line. If the tangent of the angle between them is $\\dfrac13$, find the slopes of the lines.",
    "formula": "$\\tan\\theta=\\left|\\dfrac{m_2-m_1}{1+m_1m_2}\\right|$",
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
    "formula": "$\\tan\\theta=\\left|\\dfrac{m_2-m_1}{1+m_1m_2}\\right|$",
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
    "formula": "$d=\\dfrac{|Ax_1+By_1+C|}{\\sqrt{A^2+B^2}}$",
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
    "formula": "$\\tan\\theta=\\left|\\dfrac{m_2-m_1}{1+m_1m_2}\\right|$",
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
    "formula": "$\\tan\\theta=\\left|\\dfrac{m_2-m_1}{1+m_1m_2}\\right|$",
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
    "formula": "$d=\\dfrac{|C_1-C_2|}{\\sqrt{A^2+B^2}}$",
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
    "formula": "$d=\\dfrac{|Ax_1+By_1+C|}{\\sqrt{A^2+B^2}}$",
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
    "formula": "$d=\\dfrac{|Ax_1+By_1+C|}{\\sqrt{A^2+B^2}}$",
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
    "formula": "$\\tan\\theta=\\left|\\dfrac{m_2-m_1}{1+m_1m_2}\\right|$",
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
    "formula": "$d=\\dfrac{|Ax_1+By_1+C|}{\\sqrt{A^2+B^2}}$",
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
    "formula": "$d=\\dfrac{|Ax_1+By_1+C|}{\\sqrt{A^2+B^2}}$",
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
  }
]