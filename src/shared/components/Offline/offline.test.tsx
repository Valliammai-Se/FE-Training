import React from "react";
import renderWithContext from "../../utils/renderWithContext";
import Offline from ".";

describe("<Offline />", () => {
  it("Should Render Error Message When offline is true", () => {
    const { container } = renderWithContext(<Offline isOffline />);

    expect(container.getElementsByClassName("offline").length).toBe(1);
  });

  it("Should Render Error Message When offline is false", () => {
    const { container } = renderWithContext(<Offline isOffline={false} />);

    expect(container.getElementsByClassName("offline").length).toBe(0);
  });
});
