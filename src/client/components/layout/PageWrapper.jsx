import NavBar from "./NavBar";

export default function PageWrapper(props) {
    return (
      <div>
        <NavBar />
        {props.children}
      </div>
    );
}