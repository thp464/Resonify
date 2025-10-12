import { useState } from "react";
import "../styles/filter_overlay.css"
import CloseButton from 'react-bootstrap/CloseButton';
function FilterOverlay({ show, onClose }) {
  return (
    <>
      <div className={`overlay h-100 d-flex flex-column fixed-top text-light ${show ? "show" : ""}`}>
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h4 className="m-0">Filter & Sort</h4>
          <CloseButton className="d-inline" onClick={onClose} />
        </div>
        <hr></hr>
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h5 className="text-start">Sort By</h5>
        </div>
        <div className="row g-4 m-4 text-start">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Attribute 1</span>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="inlineRadios"
                  id="inlineRadio1"
                  value="option1"
                  />
                  <label className="form-check-label" htmlFor="inlineRadio1">
                  </label>
              </div>         
            </div>
            <hr></hr>     
          </div>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Attribute 2</span>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="inlineRadios"
                  id="inlineRadio1"
                  value="option1"
                  />
                  <label className="form-check-label" htmlFor="inlineRadio1">
                  </label>
              </div>         
            </div>
            <hr></hr>     
          </div>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Attribute 3</span>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="inlineRadios"
                  id="inlineRadio1"
                  value="option1"
                  />
                  <label className="form-check-label" htmlFor="inlineRadio1">
                  </label>
              </div>         
            </div>
            <hr></hr>     
          </div>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Attribute 4</span>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="inlineRadios"
                  id="inlineRadio1"
                  value="option1"
                  />
                  <label className="form-check-label" htmlFor="inlineRadio1">
                  </label>
              </div>         
            </div>
            <hr></hr>     
          </div>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Attribute 5</span>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="inlineRadios"
                  id="inlineRadio1"
                  value="option1"
                  />
                  <label className="form-check-label" htmlFor="inlineRadio1">
                  </label>
              </div>         
            </div>
            <hr></hr>     
          </div>
        </div>

        <div className="d-flex flex-column mt-auto mb-4 w-100">
          <hr></hr>
          <div className="d-flex justify-content-between">
            <button type="button" className="btn btn-primary ms-2 me-2 w-100">
              Reset Filter
            </button>
            <button type="button" className="btn btn-primary ms-2 me-2 w-100">
              Apply Filter
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default FilterOverlay;