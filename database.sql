CREATE TABLE person(
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    surname VARCHAR(255)
);

CREATE TABLE post(
    id SERIAL PRIMARY KEY,
    user_id INTEGER, 
    title VARCHAR(255),
    content VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES person (id)
);