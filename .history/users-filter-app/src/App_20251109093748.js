import Filter from "./components/Filter";
import UserList from "./components/UserList";

function App() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>User List</h1>
      <Filter />
      <UserList />
    </div>
  );
}

export default App;
