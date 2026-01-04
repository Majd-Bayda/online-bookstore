function Signup() {
  return (
    <div>
      <h1>Signup</h1>
      <form>
        <input type="text" placeholder="Name" className="form-control mb-2" />
        <input type="email" placeholder="Email" className="form-control mb-2" />
        <input type="password" placeholder="Password" className="form-control mb-2" />
        <button className="btn btn-success">Signup</button>
      </form>
    </div>
  );
}

export default Signup;
