import { inspect } from 'node:util';

inspect.defaultOptions.depth = null;       // unlimited nesting
inspect.defaultOptions.colors = true;      // pretty colors in terminal
inspect.defaultOptions.maxArrayLength = null; // show full arrays

import Vertex from "./Vertex.js";

class Graph {
    constructor() {
        this.adjacencyList = [];
    };

    getAdjacencyList() {
        return this.adjacencyList;
    }

    // Add vertex to adjacency list
    addVertex(data) {
       this.adjacencyList.push(new Vertex(data));
    }; 
    // Need path

    // [x,y]
    knightMoves(startingSquare,destinationSquare) {
        // Edge case, if starting square is destination square
        if (startingSquare[0] === destinationSquare[0] && startingSquare[1] === destinationSquare[1]) {
            console.log("You’re already at the destination!");
        };
        
        let pathResult;
        const destinationSquareString = `${destinationSquare[0]},${destinationSquare[1]}`;

        // Adding starting square/vertex to adjacency list
        this.addVertex(startingSquare);
        // Initialize visited squares array (array of verticies position)
        const visitedSquares = new Set();

        // Adding starting vertex/square to visited squares set as a string
        visitedSquares.add(`${startingSquare[0]},${startingSquare[1]}`)

        //visitedSquares.add(`${startingSquare[0]},${startingSquare[1]}`);

        function checkIfSquareWasVisited(squareToCheck) {
            // Convert array input to string
            const squareToCheckString = `${squareToCheck[0]},${squareToCheck[1]}`;
            // Set squareWasVisited to false as default
            let squareWasVisited = false;
            // Check if visitedSquares set has squareToCheck (string coordinate). If it does, mark squareWasVisited to true.
            if (visitedSquares.has(squareToCheckString)) squareWasVisited = true;  
            return squareWasVisited;
            
        };


        // Construct shortest path of desination square
        function constructAndPrintShortestPath(destinationVertex) {
            let path = [destinationVertex.coordinate];
            let movesCount

            let currentVertex = destinationVertex;
            while (currentVertex.previousMove) {
                path.push(currentVertex.previousMove.coordinate)

                currentVertex = currentVertex.previousMove;

            }
            path.reverse();
            console.log(`You made it in ${path.length-1} moves!`)
            console.log("Here's your path", path)
        };

        
        
        // Starting square vertex
        const moveOrginVertex = this.adjacencyList[this.adjacencyList.length - 1];
        // Initialize queue with starting square vertex
        const queue = [moveOrginVertex];
        let queueIndexPosition = 0;


        // If the move has been found, everything to the left has led to the move.. Store what led to move in vertex, parent move!!!
        while (queueIndexPosition < queue.length) {
            // Current square coordinate
            const currentSquareCoordinate = queue[queueIndexPosition].coordinate;
    
            // Current queue's move one - one right, two down: If move is in bounds
            if (currentSquareCoordinate[0] + 1 < 8 && currentSquareCoordinate[0] + 1 > -1 && currentSquareCoordinate[1] - 2 < 8 && currentSquareCoordinate[1] - 2 > -1) {
                // If this move has not already been visited
                if (!checkIfSquareWasVisited([currentSquareCoordinate[0] + 1,currentSquareCoordinate[1] - 2])) {
                    // If this move is the destination square, reconstruct path (must compare as strings)
                    if (`${currentSquareCoordinate[0] + 1},${currentSquareCoordinate[1] - 2}` === destinationSquareString) {
                        this.addVertex([currentSquareCoordinate[0] + 1, currentSquareCoordinate[1] - 2]);
                        this.adjacencyList[this.adjacencyList.length - 1].setPreviousMove(queue[queueIndexPosition]);
                        constructAndPrintShortestPath(this.adjacencyList[this.adjacencyList.length - 1]);
                        break
                    } else { 
                        // Create vertex for move and add neighbor (this move) to current queue position vertex
                        this.addVertex([currentSquareCoordinate[0] + 1, currentSquareCoordinate[1] - 2]);
                        queue[queueIndexPosition].addNeighbor(this.adjacencyList[this.adjacencyList.length - 1]);
                        // Set new moves previous move (front of queue)
                        queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1].setPreviousMove(queue[queueIndexPosition]);
                        // Add just added current queue positions vertex neighbor (this move) to queue
                        queue.push(queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1]);
                        // Adding move vertex to visited squares set as a string
                        visitedSquares.add(`${currentSquareCoordinate[0] + 1},${currentSquareCoordinate[1] - 2}`);
                    };
                }

                
            };

            // Current queue's move two - one right, two up: If move is in bounds
            if (currentSquareCoordinate[0] + 1 < 8 && currentSquareCoordinate[0] + 1 > -1 && currentSquareCoordinate[1] + 2 < 8 && currentSquareCoordinate[1] + 2 > -1) {
                // If this move has not already been visited
                if (!checkIfSquareWasVisited([currentSquareCoordinate[0] + 1,currentSquareCoordinate[1] + 2])) {
                    // If this move is the destination square, reconstruct path (must compare as strings)
                    if (`${currentSquareCoordinate[0] + 1},${currentSquareCoordinate[1] + 2}` === destinationSquareString) {
                        this.addVertex([currentSquareCoordinate[0] + 1, currentSquareCoordinate[1] + 2]);
                        this.adjacencyList[this.adjacencyList.length - 1].setPreviousMove(queue[queueIndexPosition]);
                        constructAndPrintShortestPath(this.adjacencyList[this.adjacencyList.length - 1]);
                        break;
                    } else { 
                        //  Create vertex for move 
                        this.addVertex([currentSquareCoordinate[0] + 1, currentSquareCoordinate[1] + 2]);
                        // Add neighbor (this move) to current queue position vertex
                        queue[queueIndexPosition].addNeighbor(this.adjacencyList[this.adjacencyList.length - 1]);
                        // Set new moves previous move (front of queue)
                        queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1].setPreviousMove(queue[queueIndexPosition]);
                        // Add just added current queue positions vertex neighbor (this move) to queue
                        queue.push(queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1]);
                        // Adding move vertex to visited squares set as a string
                        visitedSquares.add(`${currentSquareCoordinate[0] + 1},${currentSquareCoordinate[1] + 2}`);
                    };
                }
            }; 

            

            // Current queue's move three - one left, two up: If move is in bounds
            if (currentSquareCoordinate[0] - 1 < 8 && currentSquareCoordinate[0] - 1 > -1 && currentSquareCoordinate[1] + 2 < 8 && currentSquareCoordinate[1] + 2 > -1) {
                // If this move has not already been visited
                if (!checkIfSquareWasVisited([currentSquareCoordinate[0] + 1,currentSquareCoordinate[1] - 2])) {
                    // If this move is the destination square, reconstruct path (must compare as strings)
                    if (`${currentSquareCoordinate[0] - 1},${currentSquareCoordinate[1] + 2}` === destinationSquareString) {
                        this.addVertex([currentSquareCoordinate[0] - 1, currentSquareCoordinate[1] + 2]);
                        this.adjacencyList[this.adjacencyList.length - 1].setPreviousMove(queue[queueIndexPosition]);
                        constructAndPrintShortestPath(this.adjacencyList[this.adjacencyList.length - 1]);
                        break
                    } else { 
                        // Create vertex for move and add neighbor (this move) to current queue position vertex
                        this.addVertex([currentSquareCoordinate[0] - 1, currentSquareCoordinate[1] + 2]);
                        queue[queueIndexPosition].addNeighbor(this.adjacencyList[this.adjacencyList.length - 1]);
                        // Set new moves previous move (front of queue)
                        queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1].setPreviousMove(queue[queueIndexPosition]);
                        // Pushing front of queue vertex (starting vertex/square) to visited squares array as a string
                        queue.push(queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1]);
                        // Adding move vertex to visited squares set as a string
                        visitedSquares.add(`${currentSquareCoordinate[0] - 1},${currentSquareCoordinate[1] + 2}`);
                    };
                }

                
            }; 

            

            // Current queue's move four - one left, two down: If move is in bounds
            if (currentSquareCoordinate[0] - 1 < 8 && currentSquareCoordinate[0] - 1 > -1 && currentSquareCoordinate[1] - 2 < 8 && currentSquareCoordinate[1] - 2 > -1) {
                // If this move has not already been visited
                if (!checkIfSquareWasVisited([currentSquareCoordinate[0] - 1,currentSquareCoordinate[1] - 2])) {
                    // If this move is the destination square, reconstruct path (must compare as strings)
                    if (`${currentSquareCoordinate[0] - 1},${currentSquareCoordinate[1] - 2}` === destinationSquareString) {
                        this.addVertex([currentSquareCoordinate[0] - 1, currentSquareCoordinate[1] - 2]);
                        this.adjacencyList[this.adjacencyList.length - 1].setPreviousMove(queue[queueIndexPosition]);
                        constructAndPrintShortestPath(this.adjacencyList[this.adjacencyList.length - 1]);
                        break
                    } else { 
                        // Create vertex for move and add neighbor (this move) to current queue position vertex
                        this.addVertex([currentSquareCoordinate[0] - 1, currentSquareCoordinate[1] - 2]); 
                        queue[queueIndexPosition].addNeighbor(this.adjacencyList[this.adjacencyList.length - 1]);
                        // Set new moves previous move (front of queue)
                        queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1].setPreviousMove(queue[queueIndexPosition]);
                        // Pushing front of queue vertex (starting vertex/square) to visited squares array as a string
                        queue.push(queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1]);
                        // Adding move vertex to visited squares set as a string
                        visitedSquares.add(`${currentSquareCoordinate[0] - 1},${currentSquareCoordinate[1] - 2}`);
                    };
                }
            }; 

            
            // Current queue's move five - two right, one up: If move is in bounds
            if (currentSquareCoordinate[0] + 2 < 8 && currentSquareCoordinate[0] + 2 > -1 && currentSquareCoordinate[1] + 1 < 8 && currentSquareCoordinate[1] + 1 > -1) {
                // If this move has not already been visited
                if (!checkIfSquareWasVisited([currentSquareCoordinate[0] + 2,currentSquareCoordinate[1] + 1])) {
                    // If this move is the destination square, reconstruct path (must compare as strings)
                    if (`${currentSquareCoordinate[0] + 2},${currentSquareCoordinate[1] + 1}` === destinationSquareString) {
                        this.addVertex([currentSquareCoordinate[0] + 2, currentSquareCoordinate[1] + 1]);
                        this.adjacencyList[this.adjacencyList.length - 1].setPreviousMove(queue[queueIndexPosition]);
                        constructAndPrintShortestPath(this.adjacencyList[this.adjacencyList.length - 1]);
                        break
                    } else { 
                        // Create vertex for move and add neighbor (this move) to current queue position vertex
                        this.addVertex([currentSquareCoordinate[0] + 2, currentSquareCoordinate[1] + 1]); 
                        queue[queueIndexPosition].addNeighbor(this.adjacencyList[this.adjacencyList.length - 1]);
                        // Set new moves previous move (front of queue)
                        queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1].setPreviousMove(queue[queueIndexPosition]);
                        // Pushing front of queue vertex (starting vertex/square) to visited squares array as a string
                        queue.push(queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1]);
                        // Adding move vertex to visited squares set as a string
                        visitedSquares.add(`${currentSquareCoordinate[0] + 2},${currentSquareCoordinate[1] + 1}`);
                    };
                };
            }; 

            
            // Current queue's move six - two right, one down: If move is in bounds
            if (currentSquareCoordinate[0] + 2 < 8 && currentSquareCoordinate[0] + 2 > -1 && currentSquareCoordinate[1] - 1 < 8 && currentSquareCoordinate[1] - 1 > -1) {
                // If this move has not already been visited
                if (!checkIfSquareWasVisited([currentSquareCoordinate[0] + 2,currentSquareCoordinate[1] - 1])) {
                    // If this move is the destination square, reconstruct path (must compare as strings)
                    if (`${currentSquareCoordinate[0] + 2},${currentSquareCoordinate[1] - 1}` === destinationSquareString) {
                        this.addVertex([currentSquareCoordinate[0] + 2, currentSquareCoordinate[1] - 1]);
                        this.adjacencyList[this.adjacencyList.length - 1].setPreviousMove(queue[queueIndexPosition]);
                        constructAndPrintShortestPath(this.adjacencyList[this.adjacencyList.length - 1]);
                        break
                    } else { 
                        // Create vertex for move and add neighbor (this move) to current queue position vertex
                        this.addVertex([currentSquareCoordinate[0] + 2, currentSquareCoordinate[1] - 1]);
                        queue[queueIndexPosition].addNeighbor(this.adjacencyList[this.adjacencyList.length - 1]);
                        // Set new moves previous move (front of queue)
                        queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1].setPreviousMove(queue[queueIndexPosition]);
                        // Pushing front of queue vertex (starting vertex/square) to visited squares array as a string
                        queue.push(queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1]);
                        // Adding move vertex to visited squares set as a string
                        visitedSquares.add(`${currentSquareCoordinate[0] + 2},${currentSquareCoordinate[1] - 1}`);
                    };
                }
            }; 

            
            // Current queue's move seven - two left, one up: If move is in bounds
            if (currentSquareCoordinate[0] - 2 < 8 && currentSquareCoordinate[0] - 2 > -1 && currentSquareCoordinate[1] + 1 < 8 && currentSquareCoordinate[1] + 1 > -1) {
                // If this move has not already been visited
                if (!checkIfSquareWasVisited([currentSquareCoordinate[0] - 2,currentSquareCoordinate[1] + 1])) {
                    // If this move is the destination square, reconstruct path (must compare as strings)
                    if (`${currentSquareCoordinate[0] - 2},${currentSquareCoordinate[1] + 1}` === destinationSquareString) {
                        this.addVertex([currentSquareCoordinate[0] - 2, currentSquareCoordinate[1] + 1]);
                        this.adjacencyList[this.adjacencyList.length - 1].setPreviousMove(queue[queueIndexPosition]);
                        constructAndPrintShortestPath(this.adjacencyList[this.adjacencyList.length - 1]);
                        break
                    } else { 
                        // Create vertex for move and add neighbor (this move) to current queue position vertex
                        this.addVertex([currentSquareCoordinate[0] - 2, currentSquareCoordinate[1] + 1]); 
                        queue[queueIndexPosition].addNeighbor(this.adjacencyList[this.adjacencyList.length - 1]);
                        // Set new moves previous move (front of queue)
                        queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1].setPreviousMove(queue[queueIndexPosition]);
                        // Pushing front of queue vertex (starting vertex/square) to visited squares array as a string
                        queue.push(queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1]);
                        // Adding move vertex to visited squares set as a string
                        visitedSquares.add(`${currentSquareCoordinate[0] - 2},${currentSquareCoordinate[1] + 1}`);
                    };
                };
            };
            
            
            // Current queue's move eight - two left, one down: If move is in bounds
            if (currentSquareCoordinate[0] - 2 < 8 && currentSquareCoordinate[0] - 2 > -1 && currentSquareCoordinate[1] - 1 < 8 && currentSquareCoordinate[1] - 1 > -1) {
                // If this move has not already been visited
                if (!checkIfSquareWasVisited([currentSquareCoordinate[0] - 2,currentSquareCoordinate[1] - 1])) {
                    // If this move is the destination square, reconstruct path (must compare as strings)
                    if (`${currentSquareCoordinate[0] - 2},${currentSquareCoordinate[1] - 1}` === destinationSquareString) {
                        this.addVertex([currentSquareCoordinate[0] - 2, currentSquareCoordinate[1] - 1]);
                        this.adjacencyList[this.adjacencyList.length - 1].setPreviousMove(queue[queueIndexPosition]);
                        constructAndPrintShortestPath(this.adjacencyList[this.adjacencyList.length - 1]);
                        break
                    } else { 
                        // Create vertex for move and add neighbor (this move) to current queue position vertex
                        this.addVertex([currentSquareCoordinate[0] - 2, currentSquareCoordinate[1] - 1]); 
                        queue[queueIndexPosition].addNeighbor(this.adjacencyList[this.adjacencyList.length - 1]);
                        // Set new moves previous move (front of queue)
                        queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1].setPreviousMove(queue[queueIndexPosition]);
                        // Pushing front of queue vertex (starting vertex/square) to visited squares array as a string
                        queue.push(queue[queueIndexPosition].neighbors[queue[queueIndexPosition].neighbors.length-1]);
                        // Adding move vertex to visited squares set as a string
                        visitedSquares.add(`${currentSquareCoordinate[0] - 2},${currentSquareCoordinate[1] - 1}`);
                    };
                };
            };
            
            
            queueIndexPosition++;
        };
    };
};





const chessBoard = new Graph();







chessBoard.knightMoves([0,0],[7,7]);


