import React from 'react';
import PropTypes from 'prop-types';

const StudentCard = ({ student, onClick }) => {
    return (
        <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div
                className="card h-100 shadow-sm student-card"
                onClick={() => onClick(student)}
                style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
                <div className="position-relative">
                    <img
                        src={student.image}
                        className="card-img-top student-image"
                        alt={student.fullName}
                        style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="position-absolute top-0 end-0 m-2">
                        <span className={`badge ${student.gpa >= 4.5 ? 'bg-success' : student.gpa >= 4.0 ? 'bg-warning' : 'bg-danger'}`}>
                            GPA: {student.gpa}
                        </span>
                    </div>
                </div>

                <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-primary">{student.fullName}</h5>
                    <p className="card-text mb-1">
                        <i className="bi bi-people me-2"></i>
                        Группа: <strong>{student.group}</strong>
                    </p>
                    <p className="card-text mb-1">
                        <i className="bi bi-mortarboard me-2"></i>
                        Курс: <strong>{student.year}</strong>
                    </p>
                    <p className="card-text mb-1">
                        <i className="bi bi-envelope me-2"></i>
                        {student.email}
                    </p>

                    <div className="mt-auto pt-3">
                        <button className="btn btn-outline-primary w-100">
                            <i className="bi bi-eye me-2"></i>
                            Подробнее
                        </button>
                    </div>
                </div>

                <div className="card-footer bg-transparent border-top-0">
                    <small className="text-muted">
                        <i className="bi bi-star-fill text-warning me-1"></i>
                        {student.achievements.length} достижений
                    </small>
                </div>
            </div>
        </div>
    );
};

StudentCard.propTypes = {
    student: PropTypes.object.isRequired,
    onClick: PropTypes.func.isRequired
};

export default StudentCard;