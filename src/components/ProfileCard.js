import React, { Component } from "react";

export default class ProfileCard extends Component {
  render() {
    const { fullName, bio, imgSrc, profession } = this.props.person;

    return (
      <div className="d-flex justify-content-center mt-4">
        <div
          className="card shadow border border-dark"
          style={{ width: "22rem" }}
        >
          <img
            src={imgSrc}
            className="card-img-top"
            alt="profile"
            style={{ objectFit: "cover", height: "300px" }}
          />
          <div className="card-body text-center">
            <h4 className="card-title">{fullName}</h4>
            <h6 className="card-subtitle mb-2 text-muted">{profession}</h6>
            <p className="card-text mt-2">{bio}</p>
          </div>
        </div>
      </div>
    );
  }
}
