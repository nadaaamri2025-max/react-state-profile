import React, { Component } from "react";
import NavBar from "./components/NavBar";
import ProfileCard from "./components/ProfileCard";

export default class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Rania Toukebri",
        bio: "Prominent Tunisian aerospace engineer and project manager at Airbus Defence and Space.",
        imgSrc:
          "https://managers.tn/wp-content/uploads/2022/12/rania-toukebri.jpg",
        profession: "Aerospace Engineer",
      },
      show: false,
      timeInterval: 0,
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ timeInterval: this.state.timeInterval + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    const { person, show, timeInterval } = this.state;

    return (
      <>
        {/* NAVBAR */}
        <NavBar />

        <div className="container text-center mt-5">
          {/* BUTTON WITH EYE ICON */}
          <button
            className="btn btn-dark mb-3"
            onClick={this.toggleShow}
            style={{ fontSize: "22px" }}
          >
            {show ? "⌣" : "👁️"}
          </button>

          <p>Component mounted since: {timeInterval} seconds</p>

          {show && <ProfileCard person={person} />}
        </div>
      </>
    );
  }
}
