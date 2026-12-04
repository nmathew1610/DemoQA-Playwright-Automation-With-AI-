const path = require('path');

const picture = path.join(__dirname, 'files', 'profile.png');

module.exports = {
  /** Every field filled. */
  fullStudent: {
    firstName: 'Nivi',
    lastName: 'Mathew',
    email: 'nivi.mathew@example.com',
    gender: 'Female',
    mobile: '9876543210',
    dateOfBirth: { day: 15, month: 5, year: 1995 },
    subjects: ['Maths', 'Computer Science'],
    hobbies: ['Reading', 'Music'],
    picture,
    pictureName: 'profile.png',
    currentAddress: '221B Baker Street, London',
    state: 'NCR',
    city: 'Delhi',
  },

  /** Only the mandatory fields: first name, last name, gender, mobile. */
  minimalStudent: {
    firstName: 'Min',
    lastName: 'Imal',
    gender: 'Male',
    mobile: '1234567890',
  },

  statesAndCities: {
    NCR: ['Delhi', 'Gurgaon', 'Noida'],
    'Uttar Pradesh': ['Agra', 'Lucknow', 'Merrut'],
    Haryana: ['Karnal', 'Panipat'],
    Rajasthan: ['Jaipur', 'Jaiselmer'],
  },
};
