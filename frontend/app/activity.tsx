import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function ActivityScreen() {
  const [isActivityRunning, setIsActivityRunning] = useState(false);
  const [timer, setTimer] = useState(0);
  const [peopleEngaged, setPeopleEngaged] = useState('');
  const [machinePresent, setMachinePresent] = useState(null);
  const [selectedGiveaway, setSelectedGiveaway] = useState('');
  const [giveawayQuantity, setGiveawayQuantity] = useState('');
  const [photos, setPhotos] = useState([]);
  const router = useRouter();

  const giveawayItems = [
    'Branded Pens',
    'Notebooks',
    'Keychains', 
    'Stickers',
    'Brochures',
    'Sample Products',
    'Discount Coupons',
  ];

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (isActivityRunning) {
      interval = setInterval(() => {
        setTimer(timer => timer + 1);
      }, 1000);
    } else if (!isActivityRunning && timer !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActivityRunning, timer]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startActivity = async () => {
    // Request camera permissions
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera permission is required to start activities');
      return;
    }

    // Take initial photo
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled) {
      setPhotos([result.assets[0]]);
      setIsActivityRunning(true);
      setTimer(0);
      Alert.alert('Activity Started', 'Timer is now running. Don\'t forget to add engagement details!');
    }
  };

  const addPhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled) {
      setPhotos([...photos, result.assets[0]]);
    }
  };

  const endActivity = () => {
    if (!peopleEngaged || machinePresent === null) {
      Alert.alert('Incomplete Data', 'Please fill in all required fields before ending the activity.');
      return;
    }

    setIsActivityRunning(false);
    
    const activityData = {
      duration: formatTime(timer),
      peopleEngaged: parseInt(peopleEngaged),
      machinePresent,
      giveaway: selectedGiveaway,
      giveawayQuantity: parseInt(giveawayQuantity) || 0,
      photos: photos.length,
    };

    Alert.alert(
      'Activity Completed',
      `Duration: ${activityData.duration}\nPeople Engaged: ${activityData.peopleEngaged}\nPhotos: ${activityData.photos}`,
      [
        { text: 'Save & Continue', onPress: () => resetForm() },
        { text: 'Back to Home', onPress: () => router.back() },
      ]
    );
  };

  const resetForm = () => {
    setTimer(0);
    setPeopleEngaged('');
    setMachinePresent(null);
    setSelectedGiveaway('');
    setGiveawayQuantity('');
    setPhotos([]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Activity Tracker</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Timer Section */}
        <View style={styles.timerSection}>
          <View style={styles.timerContainer}>
            <MaterialIcons 
              name={isActivityRunning ? "pause" : "play-arrow"} 
              size={32} 
              color={isActivityRunning ? "#ef4444" : "#10b981"} 
            />
            <Text style={styles.timerText}>{formatTime(timer)}</Text>
          </View>
          <Text style={styles.timerStatus}>
            {isActivityRunning ? 'Activity in Progress' : 'Ready to Start'}
          </Text>
        </View>

        {/* Start Activity Button */}
        {!isActivityRunning && (
          <TouchableOpacity style={styles.startButton} onPress={startActivity}>
            <MaterialIcons name="camera-alt" size={24} color="#ffffff" />
            <Text style={styles.startButtonText}>Start Activity</Text>
          </TouchableOpacity>
        )}

        {/* Activity Details Form */}
        {isActivityRunning && (
          <View style={styles.formSection}>
            {/* Photos Section */}
            <View style={styles.photoSection}>
              <Text style={styles.sectionTitle}>Activity Photos</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoScroll}>
                {photos.map((photo, index) => (
                  <View key={index} style={styles.photoContainer}>
                    <Image 
                      source={{ uri: `data:image/jpeg;base64,${photo.base64}` }} 
                      style={styles.photo} 
                    />
                  </View>
                ))}
                <TouchableOpacity style={styles.addPhotoButton} onPress={addPhoto}>
                  <MaterialIcons name="add-a-photo" size={32} color="#6b7280" />
                  <Text style={styles.addPhotoText}>Add Photo</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>

            {/* People Engaged */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Number of People Engaged *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter number of people"
                value={peopleEngaged}
                onChangeText={setPeopleEngaged}
                keyboardType="number-pad"
              />
            </View>

            {/* Machine Presence */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Machine Present? *</Text>
              <View style={styles.radioContainer}>
                <TouchableOpacity 
                  style={[styles.radioButton, machinePresent === true && styles.radioSelected]}
                  onPress={() => setMachinePresent(true)}
                >
                  <Text style={[styles.radioText, machinePresent === true && styles.radioTextSelected]}>
                    Yes
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.radioButton, machinePresent === false && styles.radioSelected]}
                  onPress={() => setMachinePresent(false)}
                >
                  <Text style={[styles.radioText, machinePresent === false && styles.radioTextSelected]}>
                    No
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Giveaway Items */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Giveaway Items</Text>
              <View style={styles.dropdownContainer}>
                {giveawayItems.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dropdownItem,
                      selectedGiveaway === item && styles.dropdownItemSelected
                    ]}
                    onPress={() => setSelectedGiveaway(item)}
                  >
                    <Text style={[
                      styles.dropdownText,
                      selectedGiveaway === item && styles.dropdownTextSelected
                    ]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              {selectedGiveaway && (
                <TextInput
                  style={[styles.input, { marginTop: 12 }]}
                  placeholder="Quantity distributed"
                  value={giveawayQuantity}
                  onChangeText={setGiveawayQuantity}
                  keyboardType="number-pad"
                />
              )}
            </View>

            {/* End Activity Button */}
            <TouchableOpacity style={styles.endButton} onPress={endActivity}>
              <MaterialIcons name="stop" size={24} color="#ffffff" />
              <Text style={styles.endButtonText}>End Activity</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Activity Summary (when not running) */}
        {!isActivityRunning && timer > 0 && (
          <View style={styles.summarySection}>
            <Text style={styles.sectionTitle}>Last Activity Summary</Text>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryText}>Duration: {formatTime(timer)}</Text>
              <Text style={styles.summaryText}>Photos Taken: {photos.length}</Text>
              <Text style={styles.summaryText}>People Engaged: {peopleEngaged || 'Not recorded'}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  timerSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  timerText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 12,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  timerStatus: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 8,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10b981',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  startButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  formSection: {
    marginBottom: 32,
  },
  photoSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  photoScroll: {
    marginBottom: 12,
  },
  photoContainer: {
    marginRight: 12,
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  addPhotoButton: {
    width: 80,
    height: 80,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPhotoText: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 4,
    textAlign: 'center',
  },
  inputSection: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  radioContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  radioButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  radioSelected: {
    backgroundColor: '#eff6ff',
    borderColor: '#2563eb',
  },
  radioText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  radioTextSelected: {
    color: '#2563eb',
  },
  dropdownContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  dropdownItemSelected: {
    backgroundColor: '#eff6ff',
  },
  dropdownText: {
    fontSize: 16,
    color: '#374151',
  },
  dropdownTextSelected: {
    color: '#2563eb',
    fontWeight: '500',
  },
  endButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  endButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  summarySection: {
    marginBottom: 32,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  summaryText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
});