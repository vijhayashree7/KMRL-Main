import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Modal, StyleSheet, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const ProfileScreen = () => {
  // --- 1. STATE MANAGEMENT ---
  const [profilePic, setProfilePic] = useState(null); // Stores the current profile image
  const [isModalVisible, setModalVisible] = useState(false); // Controls the popup window

  // --- 2. AVATAR DATA (The 6 Avatars) ---
   // Updated list of 6 Avatars (Using reliable Robohash links)
    // Professional Human Avatars (Suitable for KMRL Staff & Commuters)
  // Custom Animated Avatars with KMRL Blue Background
    // Professional Animated Avatars (KMRL Uniform Style)
  // Clothes set to Blue (0056b3), Background White (ffffff) for ID-card look.
  const avatars = [
    'https://api.dicebear.com/7.x/avataaars/png?seed=ManagerRahul&backgroundColor=ffffff&clothesColor=0056b3&accessoriesChance=10', // Male Staff 1
    'https://api.dicebear.com/7.x/avataaars/png?seed=DriverAnil&backgroundColor=ffffff&clothesColor=0056b3&accessoriesChance=5',  // Male Staff 2
    'https://api.dicebear.com/7.x/avataaars/png?seed=StaffPriya&backgroundColor=ffffff&clothesColor=0056b3&accessoriesChance=15', // Female Staff 1
    'https://api.dicebear.com/7.x/avataaars/png?seed=SecurityKumar&backgroundColor=ffffff&clothesColor=0056b3&topChance=0',      // Male Staff 3
    'https://api.dicebear.com/7.x/avataaars/png?seed=CommuterAisha&backgroundColor=ffffff&clothesColor=0056b3&accessoriesChance=0', // Female Staff 2
    'https://api.dicebear.com/7.x/avataaars/png?seed=OfficerVivek&backgroundColor=ffffff&clothesColor=0056b3&accessoriesChance=20', // Male Staff 4
  ];
  // --- 3. CAMERA FUNCTION (Take Selfie) ---
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera access is required.');
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
      cameraType: ImagePicker.CameraType.front, // Opens front camera
    });

    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
      setModalVisible(false);
    }
  };

  // --- 4. GALLERY FUNCTION (Upload from Device) ---
  const pickFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Gallery access is required.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
      setModalVisible(false);
    }
  };

  // --- 5. AVATAR SELECTION FUNCTION ---
  const selectAvatar = (uri) => {
    setProfilePic(uri);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      
      {/* --- HEADER SECTION (Blue Background) --- */}
      <View style={styles.headerBackground}>
        <View style={styles.imageContainer}>
          <Image
            // If no pic selected, show placeholder. Else show selected pic.
            source={profilePic ? { uri: profilePic } : { uri: 'https://via.placeholder.com/150' }}
            style={styles.profileImage}
          />
          
          {/* Camera Icon to open Modal */}
          <TouchableOpacity style={styles.cameraIcon} onPress={() => setModalVisible(true)}>
            <Text style={{ fontSize: 18 }}>📷</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.nameText}>Rahul Kumar</Text>
        <Text style={styles.subText}>Station Manager</Text>
        <Text style={styles.idText}>ID: KMRL-2024-88</Text>
      </View>

      {/* --- MENU SECTION --- */}
      <View style={styles.menuContainer}>
        <Text style={styles.menuItem}>My Documents</Text>
        <Text style={styles.menuItem}>App Settings</Text>
        <Text style={styles.menuItem}>Help & Support</Text>
        <Text style={styles.menuItem}>About KMRL App</Text>
      </View>

      {/* --- MODAL (POPUP) SECTION --- */}
            {/* --- MODAL (POPUP) SECTION --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {/* Added ScrollView so you can scroll down if screen is small */}
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>Update Profile Photo</Text>

              {/* Button: Take Photo */}
              <TouchableOpacity style={styles.modalButton} onPress={takePhoto}>
                <Text style={styles.buttonText}>📷 Take Photo (Selfie)</Text>
              </TouchableOpacity>

              {/* Button: Upload from Gallery */}
              <TouchableOpacity style={[styles.modalButton, { backgroundColor: '#555' }]} onPress={pickFromGallery}>
                <Text style={styles.buttonText}>🖼️ Upload from Gallery</Text>
              </TouchableOpacity>

              {/* Avatar Section - Now in a Grid */}
              <Text style={{ marginTop: 15, marginBottom: 10, fontWeight: 'bold', textAlign: 'center' }}>
                Or choose an Avatar:
              </Text>
              
              <View style={styles.avatarGrid}>
                {avatars.map((avatarUri, index) => (
                  <TouchableOpacity 
                    key={index} 
                    onPress={() => selectAvatar(avatarUri)}
                    style={styles.avatarTouchable}
                  >
                    <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
                  </TouchableOpacity>
                ))}
              </View>

              {/* Close Button */}
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
                <Text style={{ color: 'red', fontWeight: 'bold' }}>Close</Text>
              </TouchableOpacity>
            </ScrollView>

          </View>
        </View>
      </Modal>
    </View>
  );
};

// --- 6. STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  
  // Header Styles
  headerBackground: {
    backgroundColor: '#0056b3',
    height: 280,
    alignItems: 'center',
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  imageContainer: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#fff',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  nameText: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  subText: { color: '#e0e0e0', fontSize: 16 },
  idText: { color: '#e0e0e0', fontSize: 12, marginTop: 5 },

  // Menu Styles
  menuContainer: {
    padding: 20,
    marginTop: 20,
  },
  menuItem: {
    fontSize: 18,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    width: '90%',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#0056b3' },
  modalButton: {
    backgroundColor: '#0056b3',
    padding: 12,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: { color: 'white', fontSize: 16 },
  avatarItem: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#eee',
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
  },
    // ... existing styles ...

  // Add these new styles for the Avatar Grid:
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center', 
    marginBottom: 10,
  },
  avatarTouchable: {
    margin: 5,
    padding: 2,
    borderWidth: 2,
    borderColor: '#0056b3', // Blue border to make it look clickable
    borderRadius: 45, // Round border
  },
  avatarImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
});

export default ProfileScreen;