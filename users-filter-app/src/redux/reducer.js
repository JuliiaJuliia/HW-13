const initialState = {
    users: [
      { id: 1, name: "Alice Johnson" },
      { id: 2, name: "Bob Smith" },
      { id: 3, name: "Charlie Brown" },
      { id: 4, name: "David Wilson" },
    ],
    filter: "",
  };
  
  function reducer(state = initialState, action) {
    switch (action.type) {
      case "SET_FILTER":
        return { ...state, filter: action.payload };
      default:
        return state;
    }
  }
  
  export default reducer;
  