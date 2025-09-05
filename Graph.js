import Vertex from "./Vertex.js";

class Graph {
    constructor() {
        this.adjacencyList = [];
    };

    addVertex(data) {
       this.adjacencyList.push(new Vertex(data));
    };
};



const chessBoard = new Graph();
//