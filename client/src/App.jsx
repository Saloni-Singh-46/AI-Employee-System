import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import AIRecommendation from "./components/AIRecommendation";

function App() {

  return (
    <div style={{padding:"20px"}}>

      <h1>AI Employee Analytics System</h1>

      <EmployeeForm />

      <hr />

      <EmployeeList />

      <hr />

      <AIRecommendation />

    </div>
  );
}

export default App;