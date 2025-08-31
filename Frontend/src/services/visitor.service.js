import axios from 'axios';

const API_URL = 'http://localhost:8080/api/visitor/';

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (user) {
    return { headers: { Authorization: 'Bearer ' + user } };
  } else {
    return {};
  }
};

const addVisitor = (name, contactNumber, reasonForVisit) => {
  return axios.post(API_URL + 'add', {
    name,
    contactNumber,
    reasonForVisit
  }, getAuthHeader());
};

const markExit = (visitorId) => {
  return axios.post(API_URL + 'exit', {
    visitorId
  }, getAuthHeader());
};

const getAllVisitors = () => {
  return axios.get(API_URL + 'all', getAuthHeader());
};

const visitorService = {
  addVisitor,
  markExit,
  getAllVisitors
};
export default visitorService;