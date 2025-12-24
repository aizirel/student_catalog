import React from 'react';
import PropTypes from 'prop-types';

const StudentDetail = ({ student, onBack }) => {
    const getGpaColor = (gpa) => {
        if (gpa >= 4.5) return 'success';
        if (gpa >= 4.0) return 'warning';
        return 'danger';
    };

    return (
        <div className="container mt-4 animate__animated animate__fadeIn">
            {/* Кнопка назад */}
            <div className="mb-4">
                <button
                    className="btn btn-outline-secondary"
                    onClick={onBack}
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Назад к списку
                </button>
            </div>

            {/* Основная информация */}
            <div className="card shadow-lg">
                <div className="row g-0">
                    {/* Фото */}
                    <div className="col-md-4 p-4 text-center">
                        <img
                            src={student.image}
                            className="img-fluid rounded-circle shadow"
                            alt={student.fullName}
                            style={{
                                width: '300px',
                                height: '300px',
                                objectFit: 'cover',
                                border: '5px solid #e9ecef'
                            }}
                        />
                        <div className="mt-4">
                            <span className={`badge bg-${getGpaColor(student.gpa)} fs-5 p-3`}>
                                GPA: {student.gpa}
                            </span>
                        </div>
                    </div>

                    {/* Информация */}
                    <div className="col-md-8">
                        <div className="card-body p-4">
                            <h1 className="card-title text-primary mb-4">
                                {student.fullName}
                                <span className="badge bg-info ms-3 fs-6">
                                    ID: {student.id}
                                </span>
                            </h1>

                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <h5 className="border-bottom pb-2">
                                        <i className="bi bi-person-badge me-2"></i>
                                        Основная информация
                                    </h5>
                                    <p>
                                        <strong><i className="bi bi-people me-2"></i>Группа:</strong>
                                        <span className="badge bg-secondary ms-2">{student.group}</span>
                                    </p>
                                    <p>
                                        <strong><i className="bi bi-mortarboard me-2"></i>Курс:</strong>
                                        <span className="badge bg-info ms-2">{student.year} курс</span>
                                    </p>
                                    <p>
                                        <strong><i className="bi bi-building me-2"></i>Факультет:</strong>
                                        {student.faculty}
                                    </p>
                                    <p>
                                        <strong><i className="bi bi-briefcase me-2"></i>Специализация:</strong>
                                        {student.specialization}
                                    </p>
                                </div>

                                <div className="col-md-6">
                                    <h5 className="border-bottom pb-2">
                                        <i className="bi bi-envelope me-2"></i>
                                        Контактная информация
                                    </h5>
                                    <p>
                                        <strong><i className="bi bi-envelope me-2"></i>Email:</strong>
                                        <a href={`mailto:${student.email}`} className="ms-2">{student.email}</a>
                                    </p>
                                    <p>
                                        <strong><i className="bi bi-telephone me-2"></i>Телефон:</strong>
                                        <a href={`tel:${student.phone}`} className="ms-2">{student.phone}</a>
                                    </p>
                                    <p>
                                        <strong><i className="bi bi-geo-alt me-2"></i>Адрес:</strong>
                                        {student.address}
                                    </p>
                                    <p>
                                        <strong><i className="bi bi-calendar me-2"></i>Дата рождения:</strong>
                                        {new Date(student.birthDate).toLocaleDateString('ru-RU')}
                                    </p>
                                </div>
                            </div>

                            {/* Курсы */}
                            <div className="mb-4">
                                <h5 className="border-bottom pb-2">
                                    <i className="bi bi-book me-2"></i>
                                    Изучаемые курсы
                                </h5>
                                <div className="d-flex flex-wrap gap-2 mt-3">
                                    {student.courses.map((course, index) => (
                                        <span key={index} className="badge bg-light text-dark border p-2">
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Достижения */}
                            <div className="mb-4">
                                <h5 className="border-bottom pb-2">
                                    <i className="bi bi-trophy me-2"></i>
                                    Достижения
                                </h5>
                                <ul className="list-group list-group-flush">
                                    {student.achievements.map((achievement, index) => (
                                        <li key={index} className="list-group-item">
                                            <i className="bi bi-check-circle text-success me-2"></i>
                                            {achievement}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Статистика */}
                            <div className="row text-center bg-light p-3 rounded">
                                <div className="col">
                                    <h4 className="text-primary">{student.courses.length}</h4>
                                    <p className="text-muted mb-0">Курсов</p>
                                </div>
                                <div className="col">
                                    <h4 className="text-primary">{student.achievements.length}</h4>
                                    <p className="text-muted mb-0">Достижений</p>
                                </div>
                                <div className="col">
                                    <h4 className="text-primary">{student.year}</h4>
                                    <p className="text-muted mb-0">Курс обучения</p>
                                </div>
                                <div className="col">
                                    <h4 className="text-primary">{student.gpa}</h4>
                                    <p className="text-muted mb-0">Средний балл</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Дополнительная навигация */}
            <div className="text-center mt-4">
                <button
                    className="btn btn-primary me-3"
                    onClick={() => window.print()}
                >
                    <i className="bi bi-printer me-2"></i>
                    Распечатать профиль
                </button>
                <button
                    className="btn btn-outline-primary"
                    onClick={onBack}
                >
                    <i className="bi bi-list me-2"></i>
                    Вернуться к списку
                </button>
            </div>
        </div>
    );
};

StudentDetail.propTypes = {
    student: PropTypes.object.isRequired,
    onBack: PropTypes.func.isRequired
};

export default StudentDetail;