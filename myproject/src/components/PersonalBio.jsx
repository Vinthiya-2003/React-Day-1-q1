import React from "react";
import PropTypes from "prop-types";
import "./PersonalBio.css";

function PersonalBio({ name, age, bio }) {
  return (
    <article className="personal-bio">
      <h2 className="personal-bio__name">{name}</h2>
      <p className="personal-bio__age">Age: <span>{age}</span></p>
      <p className="personal-bio__bio">{bio}</p>
    </article>
  );
}

PersonalBio.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  bio: PropTypes.string.isRequired,
};

export default PersonalBio;
