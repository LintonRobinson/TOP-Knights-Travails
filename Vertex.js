class Vertex {
    constructor(coordinate) {
        // Array representation of coordinate;
        this.coordinate = coordinate;
        this.neighbors = [];
        this.previousMove = null;

    };

    addNeighbor(vertex) {
        this.neighbors.push(vertex);
    };

    setPreviousMove(previousMove) {
        this.previousMove = previousMove;
    };


}

export default Vertex