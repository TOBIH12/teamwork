const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../index'); // Adjust the path as necessary

chai.use(chaiHttp);
const { expect } = chai;
describe('User Creation', () => {
    it('should create a new user successfully', (done) => {
        chai.request(app)
            .post('/api/v1/users/admin/createUser')
            .send({
                firstname: 'John',
                lastname: 'Doe',
                email: 'johndoe@gmail.com',
                password: 'password123',
                gender: 'male',
                jobrole: 'developer',
                department: 'engineering',
                address: '123 Main St'
    })
            .end((err, res) => {
                expect(res).to.have.status(201);
                expect(res.body).to.be.an('object');
                expect(res.body).to.have.property('status', 'success');
                expect(res.body.data).to.have.property('message').that.includes('User John Doe created successfully');
                expect(res.body.data).to.have.property('userID');
                expect(res.body.data).to.have.property('jobrole', 'developer');
                done();
            });
    });
});