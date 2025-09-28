import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Mock data
const mockMetrics = {
  peopleEngaged: 45,
  surveysCompleted: 23,
  locationsVisited: 8,
  targetVsActual: {
    target: 50,
    actual: 45,
  },
};

export default function HomeScreen() {
  const [isDayStarted, setIsDayStarted] = useState(false);
  const [progressLoading, setProgressLoading] = useState(false);
  const router = useRouter();

  const handleStartEndDay = () => {
    setProgressLoading(true);
    
    setTimeout(() => {
      setIsDayStarted(!isDayStarted);
      setProgressLoading(false);
      
      Alert.alert(
        'Success', 
        isDayStarted ? 'Day ended successfully!' : 'Day started successfully!'
      );
    }, 2000);
  };

  const handleActivity = () => {
    router.push('/activity');
  };

  const handleSyncData = () => {
    setProgressLoading(true);
    
    setTimeout(() => {
      setProgressLoading(false);
      Alert.alert('Success', 'Data synced successfully!');
    }, 1500);
  };

  const MetricCard = ({ title, value, icon, color }: any) => (
    <View style={[styles.metricCard, { borderLeftColor: color }]}>
      <View style={styles.metricContent}>
        <View style={styles.metricIconContainer}>
          <MaterialIcons name={icon} size={24} color={color} />
        </View>
        <View style={styles.metricText}>
          <Text style={styles.metricTitle}>{title}</Text>
          <Text style={styles.metricValue}>{value}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Sticky Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Market Personnel</Text>
        <View style={styles.headerActions}>
          {progressLoading && (
            <View style={styles.progressLoader}>
              <MaterialIcons name="sync" size={20} color="#2563eb" />
            </View>
          )}
          <TouchableOpacity style={styles.notificationButton}>
            <MaterialIcons name="notifications" size={24} color="#374151" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          <TouchableOpacity 
            style={[
              styles.actionButton, 
              isDayStarted ? styles.endDayButton : styles.startDayButton
            ]}
            onPress={handleStartEndDay}
            disabled={progressLoading}
          >
            <MaterialIcons 
              name={isDayStarted ? "stop" : "play-arrow"} 
              size={24} 
              color="#ffffff" 
            />
            <Text style={styles.actionButtonText}>
              {isDayStarted ? 'End the Day' : 'Start the Day'}
            </Text>
          </TouchableOpacity>

          <View style={styles.secondaryActions}>
            <TouchableOpacity style={styles.secondaryButton} onPress={handleActivity}>
              <MaterialIcons name="camera-alt" size={20} color="#2563eb" />
              <Text style={styles.secondaryButtonText}>Activity</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.secondaryButton} 
              onPress={handleSyncData}
              disabled={progressLoading}
            >
              <MaterialIcons name="sync" size={20} color="#2563eb" />
              <Text style={styles.secondaryButtonText}>Sync Data</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Metrics Cards */}
        <View style={styles.metricsSection}>
          <Text style={styles.sectionTitle}>Today's Performance</Text>
          
          <MetricCard
            title="People Engaged"
            value={mockMetrics.peopleEngaged}
            icon="people"
            color="#10b981"
          />
          
          <MetricCard
            title="Surveys Completed"
            value={mockMetrics.surveysCompleted}
            icon="assignment"
            color="#3b82f6"
          />
          
          <MetricCard
            title="Locations Visited"
            value={mockMetrics.locationsVisited}
            icon="location-on"
            color="#f59e0b"
          />
          
          <View style={[styles.metricCard, { borderLeftColor: '#8b5cf6' }]}>
            <View style={styles.metricContent}>
              <View style={styles.metricIconContainer}>
                <MaterialIcons name="trending-up" size={24} color="#8b5cf6" />
              </View>
              <View style={styles.metricText}>
                <Text style={styles.metricTitle}>Target vs Actual</Text>
                <Text style={styles.metricValue}>
                  {mockMetrics.targetVsActual.actual} / {mockMetrics.targetVsActual.target}
                </Text>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${(mockMetrics.targetVsActual.actual / mockMetrics.targetVsActual.target) * 100}%` 
                      }
                    ]} 
                  />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickAction}>
              <MaterialIcons name="schedule" size={32} color="#6366f1" />
              <Text style={styles.quickActionText}>Time Tracker</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <MaterialIcons name="photo-library" size={32} color="#06b6d4" />
              <Text style={styles.quickActionText}>Photo Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <MaterialIcons name="map" size={32} color="#10b981" />
              <Text style={styles.quickActionText}>Locations</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <MaterialIcons name="settings" size={32} color="#8b5cf6" />
              <Text style={styles.quickActionText}>Settings</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressLoader: {
    marginRight: 16,
    padding: 4,
  },
  notificationButton: {
    position: 'relative',
    padding: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#ef4444',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  actionsSection: {
    marginTop: 20,
    marginBottom: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  startDayButton: {
    backgroundColor: '#10b981',
  },
  endDayButton: {
    backgroundColor: '#ef4444',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  secondaryActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  secondaryButtonText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  metricsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  metricCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  metricContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#f3f4f6',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  metricText: {
    flex: 1,
  },
  metricTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8b5cf6',
    borderRadius: 3,
  },
  quickActionsSection: {
    marginBottom: 32,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAction: {
    width: '48%',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 12,
    color: '#374151',
    marginTop: 8,
    fontWeight: '500',
  },
});