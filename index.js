// first lets create the adjacency list
// we need for all 64 vertices the valid vertices they can visit
const adjMat = {};
for(let y=0;y<8;y++){
    for(let x=0;x<8;x++){
        adjMat[`[${x},${y}]`] = getValidMoves(x,y);
    }
}

function getValidMoves(x,y){
    const tempAdd = [[1,2],[2,1],[-1,-2],[-2,-1],[-1,2],[2,-1],[1,-2],[-2,1]];
    const resArr = [];
    for(const val of tempAdd){
        const sum = [val[0]+x,val[1]+y];
        if(sum[0]>=0&&sum[0]<=7&&sum[1]>=0&&sum[1]<=7) resArr.push(sum);
    }
    return resArr;
}

function knightMoves(start,end){
    const ansArray = BreadthFirstShortestPath(`[${start}]`,`[${end}]`,adjMat);
    if(ansArray.length>0){
        console.log(`=> You made it in ${ansArray.length-1} moves!  Here's your path:`);
        for(let val of ansArray){
            console.log(val);
        }
    }
}

function BreadthFirstShortestPath(start,end,adjList){
    const dist = Object.fromEntries(
        Object.entries(adjList).map(([key, value])=> [key,-1])
    );
    const parent = Object.fromEntries(
        Object.entries(adjList).map(([key, value])=> [key,-1])
    );
    const queue = [];

    queue.push(start);
    dist[start] = 0;

    while(queue.length !== 0){
        let curr = queue[0];
        queue.shift();

        if (curr == end) break;
        for(let nxt of adjList[curr]){
            nxt = `[${nxt}]`;
            if(dist[nxt] === -1){
                dist[nxt] = dist[curr] + 1;
                parent[nxt] = curr;
                queue.push(nxt);
            }
        }
    }

    if(dist[end] === -1) return [];
    const path = [];
    for(let v = end; v!==-1; v = parent[v]){
        path.push(v);
    }
    path.reverse();

    return path;
}

knightMoves([0,0],[7,7]);