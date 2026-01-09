import React, { useEffect, useState } from 'react';
import { FiX, FiPlus } from 'react-icons/fi';

function SOS() {
  const [sosContacts, setSosContacts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [contactNumber, setContactNumber] = useState('');

  useEffect(() => {
    getSavedContacts();
  }, []);

  const getSavedContacts = () => {
    try {
      const saved = localStorage.getItem('sosContact');
      if (saved) {
        setSosContacts(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error loading contacts:', e);
    }
  };

  const addContact = () => {
    if (!name || !contactNumber) {
      alert('Please fill all fields');
      return;
    }

    const newContact = {
      name,
      number: contactNumber,
      id: `${contactNumber}?${name}`
    };

    const updatedContacts = [...sosContacts, newContact];

    try {
      localStorage.setItem('sosContact', JSON.stringify(updatedContacts));
      setSosContacts(updatedContacts);
      setName('');
      setContactNumber('');
      setModalVisible(false);
    } catch (e) {
      alert(`Error saving contact: ${e}`);
    }
  };

  const deleteContact = (id) => {
    const updatedContacts = sosContacts.filter(contact => contact.id !== id);
    localStorage.setItem('sosContact', JSON.stringify(updatedContacts));
    setSosContacts(updatedContacts);
  };

  const getLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject('Geolocation not supported');
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const message = `I am in emergency, please help me.\nLocation: https://www.google.com/maps/dir//${latitude},${longitude}`;
          resolve(message);
        },
        (error) => {
          reject('Location denied');
        }
      );
    });
  };

  const sendMessage = async () => {
    if (sosContacts.length === 0) {
      alert('Please add at least one contact');
      return;
    }

    try {
      const msgBody = await getLocation();
      const mobileNumbers = sosContacts.map(contact => contact.number).join(',');
      
      // For web, we can open SMS with proper formatting
      const smsUrl = `sms:${mobileNumbers}?body=${encodeURIComponent(msgBody)}`;
      window.open(smsUrl, '_self');
    } catch (error) {
      alert(`Error: ${error}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 relative pb-32">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-700">
          SOS Emergency Contacts
        </h1>

        {/* Contact List */}
        <div className="space-y-4 mb-24">
          {sosContacts.length > 0 ? (
            sosContacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-white shadow-md rounded-lg p-4 border flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-lg">{contact.name}</p>
                  <p className="text-gray-600">{contact.number}</p>
                </div>
                <button
                  onClick={() => deleteContact(contact.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FiX size={24} />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No contacts added yet</p>
            </div>
          )}
        </div>

        {/* Fixed Bottom Buttons */}
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl p-4 space-y-3 max-w-4xl mx-auto">
          <button
            onClick={() => setModalVisible(true)}
            className="w-full bg-blue-600 text-white text-xl py-3 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            <FiPlus size={24} />
            Add Contact
          </button>

          <button
            onClick={sendMessage}
            className="w-full bg-red-600 text-white text-3xl font-bold py-4 rounded-lg hover:bg-red-700 transition"
          >
            Send Message
          </button>
        </div>
      </div>

      {/* Modal */}
      {modalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setModalVisible(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <FiX size={32} />
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center">
              Add Emergency Contact
            </h2>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full border rounded-lg p-3 mb-4 text-center text-lg"
            />

            <input
              type="tel"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              placeholder="Contact Number"
              className="w-full border rounded-lg p-3 mb-6 text-center text-lg"
            />

            <button
              onClick={addContact}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition text-lg"
            >
              Save Contact
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SOS;
