export type Lesson = {title:string, group:string, art:string, desc:string, example:string, task:string, code:string, steps:string[], question:string, options:string[], answer:number, minutes:number};
function lesson(title:string,group:string,art:string,desc:string,example:string,task:string,code:string,steps:string[],question:string,options:string[],answer:number,minutes:number):Lesson{return {title,group,art,desc,example,task,code,steps,question,options,answer,minutes}}
export const lessons=[
lesson("Arrays","Beginner","arrays","Store and access items in a fixed order.","Think of a row of numbered lockers. Each locker holds one item. In Java, the first locker has index 0.","Store three daily scores, 12, 18 and 15. Print the second score.",`int[] scores = {12, 18, 15};
System.out.println(scores[1]);`,["Create an integer array with the three scores in order.","Count from zero. The second score sits at index 1.","Read scores[1] and print it. The output is 18."],"Which expression reads the last score?",["scores[3]","scores[2]","scores[1]"],1,8),
lesson("Stacks","Beginner","stacks","Explore the last-in, first-out rule.","Imagine piling three books on a desk. The last book you put down is the first one you pick up.","Build an undo stack. Add Type and Paste, then remove the most recent action.",`ArrayDeque<String> undo = new ArrayDeque<>();
undo.push("Type");
undo.push("Paste");
System.out.println(undo.pop());`,["Create an empty deque to use as a stack.","Push Type, then Paste. Paste is now on top.","Pop removes and returns Paste. Type remains."],"After one pop, what does peek() return?",["Paste","Type","null"],1,10),
lesson("Hash Tables","Beginner","hash","Find values quickly using a key.","A contact list lets you look up a phone number by name. A hash map uses a key in the same way.","Store two names and their scores in a HashMap. Read Ana’s score.",`HashMap<String, Integer> scores = new HashMap<>();
scores.put("Ana", 8);
scores.put("Lee", 5);
System.out.println(scores.get("Ana"));`,["Use String for names and Integer for scores.","Insert each name and score with put.","Look up Ana using get. Java returns 8."],"What happens after scores.put(\"Ana\", 10)?",["A second Ana appears","Ana is removed","Ana’s score becomes 10"],2,12),
lesson("Queues","Beginner","stacks","Serve items in arrival order.","A ticket counter serves the first person who joined the line.","Add two customers and serve the first one.",`Queue<String> line = new ArrayDeque<>();
line.offer("Ana");
line.offer("Ravi");
System.out.println(line.poll());`,["Create an empty queue.","Offer Ana before Ravi.","Poll removes Ana from the front. Ravi is next."],"Who is at the front after the poll?",["Ravi","Ana","Nobody"],0,10),
lesson("Linear Search","Beginner","arrays","Check one item at a time.","Look along a shelf until you find a particular book.","Find the index of 7 in a small array.",`int[] values = {4, 7, 2};
int found = -1;
for (int i = 0; i < values.length; i++) {
    if (values[i] == 7) { found = i; break; }
}
System.out.println(found);`,["Start with -1 to mean missing.","Compare each number with 7, beginning at index 0.","At index 1 the values match. Save 1 and stop."],"If 7 is absent, which value is printed?",["0","7","-1"],2,10),
lesson("Insertion Sort","Intermediate","sorting","Build a sorted list one item at a time.","When sorting playing cards, slide each new card into its place among cards you already sorted.","Sort 4, 2 and 3 from smallest to largest.",`int[] a = {4, 2, 3};
for (int i = 1; i < a.length; i++) {
    int key = a[i], j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j]; j--;
    }
    a[j + 1] = key;
}
System.out.println(Arrays.toString(a));`,["Treat 4 as a sorted group of one.","Save 2. Shift 4 right and insert 2 at the front.","Save 3. Shift 4 right once and insert 3 between 2 and 4."],"What is the array after inserting 2?",["[2, 4, 3]","[2, 3, 4]","[4, 3, 2]"],0,15),
lesson("Binary Search","Intermediate","arrays","Halve the search space with each guess.","Open a sorted dictionary in the middle. The word you want can only be on one side.","Find 8 in the sorted array 2, 4, 6, 8, 10.",`int[] a = {2, 4, 6, 8, 10};
int lo = 0, hi = a.length - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == 8) { System.out.println(mid); break; }
    if (a[mid] < 8) lo = mid + 1;
    else hi = mid - 1;
}`,["Compare 8 with the middle value, 6.","Discard 6 and everything to its left.","The next middle is index 3, containing 8. Print 3."],"Which input does binary search need?",["Unique values","An even length","Sorted values"],2,15),
lesson("Linked Lists","Intermediate","stacks","Follow links from one item to the next.","Each clue in a treasure hunt points to the next clue.","Create a two-node list and print each value.",`class Node {
    int value;
    Node next;
    Node(int value) { this.value = value; }
}
Node head = new Node(4);
head.next = new Node(9);
for (Node n = head; n != null; n = n.next)
    System.out.println(n.value);`,["A node stores a value and a reference to another node.","Link the node holding 4 to the node holding 9.","Follow next until it is null. The output is 4 then 9."],"What marks the end of this list?",["A zero value","A null next reference","The head"],1,15),
lesson("Recursion","Intermediate","trees","Solve a smaller version of a problem.","Open a box containing a smaller box. Stop when you find the empty box.","Write a method that returns the factorial of a nonnegative integer.",`static int factorial(int n) {
    if (n == 0) return 1;
    return n * factorial(n - 1);
}
// factorial(4) returns 24`,["Define a stopping point. Zero factorial is 1.","For a positive number, call the same method with n minus one.","For 4, the calls return 1, 1, 2, 6 and finally 24. Use inputs up to 12 for int."],"Why does each call use n - 1?",["To double the result","To reach the stopping point","To sort the numbers"],1,15),
lesson("Binary Search Trees","Intermediate","trees","Use branches to find a value.","A guessing game asks whether your number is smaller or larger. Each answer selects a branch.","Write a method that searches a binary search tree.",`static class Node {
    int value;
    Node left, right;
}
static boolean contains(Node n, int target) {
    while (n != null) {
        if (target == n.value) return true;
        n = target < n.value ? n.left : n.right;
    }
    return false;
}`,["Begin at the root and check its value.","For a smaller target, follow the left branch. For a larger one, follow the right.","A matching node returns true. A missing branch returns false."],"At a node holding 10, where do you search for 6?",["Left branch","Right branch","Both branches"],0,18),
lesson("Merge Sort","Advanced","sorting","Split a list, sort its halves, then merge.","Two sorted lines of race finishers can be combined by always taking the faster runner at the front.","Implement the merge step for two sorted integer arrays.",`static int[] merge(int[] a, int[] b) {
    int[] out = new int[a.length + b.length];
    int i = 0, j = 0;
    for (int k = 0; k < out.length; k++) {
        if (j == b.length || (i < a.length && a[i] <= b[j]))
            out[k] = a[i++];
        else out[k] = b[j++];
    }
    return out;
}`,["Track the next unread index of each sorted half.","Copy the smaller front value and advance only its index.","When one half runs out, copy the other half’s remaining values. Merge [1,4] and [2,3] to get [1,2,3,4]."],"How many times is each element copied into out?",["Twice","Once","Once per half"],1,20),
lesson("Heaps","Advanced","trees","Retrieve the next priority item efficiently.","A task scheduler picks the job with the smallest priority number first.","Use a minimum heap to return the two smallest job numbers.",`PriorityQueue<Integer> jobs = new PriorityQueue<>();
jobs.offer(7);
jobs.offer(2);
jobs.offer(5);
System.out.println(jobs.poll());
System.out.println(jobs.poll());`,["Java’s default integer priority queue puts its smallest number at the head.","Insert all three jobs. The heap moves 2 to the head.","Poll twice. First 2 leaves, then 5."],"Which number stays in the heap?",["2","5","7"],2,18),
lesson("Graph Traversal","Advanced","trees","Explore connected places level by level.","Find nearby bus stops, then stops one connection farther away.","Visit a route network breadth-first, starting at stop 0.",`int[][] edges = {{1,2}, {0,3}, {0}, {1}};
boolean[] seen = new boolean[edges.length];
Queue<Integer> q = new ArrayDeque<>();
q.offer(0); seen[0] = true;
while (!q.isEmpty()) {
    int stop = q.poll();
    System.out.println(stop);
    for (int next : edges[stop]) {
        if (seen[next]) continue;
        seen[next] = true; q.offer(next);
    }
}`,["List each stop’s neighbours. Put stop 0 in the queue and mark it visited.","Remove the first stop, print it and add its unseen neighbours.","Repeat until the queue is empty. The order is 0, 1, 2, 3."],"Why mark a stop before adding it?",["To reverse the route","To avoid duplicate visits","To remove its neighbours"],1,20),
lesson("Dynamic Programming","Advanced","sorting","Reuse answers to overlapping subproblems.","A staircase allows one- or two-step moves. Routes to a step come from the two steps immediately below it.","Count the ways to climb five steps.",`int n = 5;
int[] ways = new int[n + 1];
ways[0] = 1; ways[1] = 1;
for (int i = 2; i <= n; i++)
    ways[i] = ways[i - 1] + ways[i - 2];
System.out.println(ways[n]);`,["Count one way to stand at the start and one way to reach step 1.","Add the two previous counts for each new step.","Steps 2 through 5 have 2, 3, 5 and 8 ways."],"How many ways reach step 6?",["10","13","16"],1,22)
];
export const xp=(i:number)=>lessons[i].group==="Beginner"?50:lessons[i].group==="Intermediate"?75:100;
