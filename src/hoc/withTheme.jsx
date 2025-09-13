import React from "react";

const withTheme = (WrappedComponent, theme) => {
  return function ThemedComponent(props) {
    const themeStyles = {
      light: {
        backgroundColor: "lightpink",
        color: "#222",
        padding: "20px",
        borderRadius: "10px",
        margin: "20px auto",
        width: "60%",
        textAlign: "center",
      },
      dark: {
        backgroundColor: "red",
        color: "#f5f5f5",
        padding: "20px",
        borderRadius: "10px",
        margin: "20px auto",
        width: "60%",
        textAlign: "center",
      },
    };

    return (
      <div style={themeStyles[theme]}>
        <WrappedComponent {...props} />
      </div>
    );
  };
};

export default withTheme;
