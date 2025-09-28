import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;

// Mock analytics data
const mockAnalyticsData = {
  daily: {
    peopleEngaged: [12, 18, 23, 15, 31, 25, 28],
    surveysCompleted: [8, 12, 15, 10, 20, 16, 18],
    locationsVisited: [3, 4, 5, 3, 6, 5, 4],
    activityHours: [4.5, 6.2, 7.1, 5.8, 8.0, 6.5, 7.2],
  },
  weekly: {
    peopleEngaged: 152,
    surveysCompleted: 99,
    locationsVisited: 30,
    activityHours: 45.3,
    averageEngagementPerLocation: 5.1,
    topPerformingDay: 'Friday',
  },
  monthly: {
    totalActivities: 89,
    totalPhotos: 267,
    completionRate: 94.2,
    targetAchievement: 88.5,
  }
};

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function AnalyticsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('Week');
  const [selectedMetric, setSelectedMetric] = useState('peopleEngaged');

  const periods = ['Day', 'Week', 'Month'];
  const metrics = [
    { key: 'peopleEngaged', label: 'People Engaged', color: '#10b981' },
    { key: 'surveysCompleted', label: 'Surveys', color: '#3b82f6' },
    { key: 'locationsVisited', label: 'Locations', color: '#f59e0b' },
    { key: 'activityHours', label: 'Hours', color: '#8b5cf6' },
  ];

  const SimpleBarChart = ({ data, color }) => {
    const maxValue = Math.max(...data);
    
    return (
      <View style={styles.chartContainer}>
        <View style={styles.chart}>
          {data.map((value, index) => {
            const height = (value / maxValue) * 120;
            return (
              <View key={index} style={styles.barContainer}>
                <View 
                  style={[
                    styles.bar, 
                    { 
                      height: height || 2,
                      backgroundColor: color 
                    }
                  ]} 
                />
                <Text style={styles.barLabel}>{daysOfWeek[index]}</Text>
                <Text style={styles.barValue}>{value}</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const MetricCard = ({ title, value, subtitle, icon, color, trend }) => (
    <View style={styles.metricCard}>
      <View style={styles.metricHeader}>
        <View style={[styles.metricIcon, { backgroundColor: color }]}>
          <MaterialIcons name={icon} size={20} color="#ffffff" />
        </View>
        <View style={styles.metricTrend}>
          <MaterialIcons 
            name={trend > 0 ? "trending-up" : "trending-down"} 
            size={16} 
            color={trend > 0 ? "#10b981" : "#ef4444"} 
          />
          <Text style={[
            styles.trendText, 
            { color: trend > 0 ? "#10b981" : "#ef4444" }
          ]}>
            {Math.abs(trend)}%
          </Text>
        </View>
      </View>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricTitle}>{title}</Text>
      {subtitle && <Text style={styles.metricSubtitle}>{subtitle}</Text>}
    </View>
  );

  const PerformanceRing = ({ percentage, color, size = 80 }) => {
    const radius = (size - 8) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <View style={[styles.ringContainer, { width: size, height: size }]}>
        <Text style={styles.percentageText}>{Math.round(percentage)}%</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
        <TouchableOpacity style={styles.exportButton}>
          <MaterialIcons name="file-download" size={24} color="#2563eb" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.selectedPeriod
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[
                styles.periodText,
                selectedPeriod === period && styles.selectedPeriodText
              ]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Key Metrics */}
        <View style={styles.metricsSection}>
          <Text style={styles.sectionTitle}>Key Metrics</Text>
          <View style={styles.metricsGrid}>
            <MetricCard
              title="People Engaged"
              value="152"
              subtitle="This week"
              icon="people"
              color="#10b981"
              trend={12}
            />
            <MetricCard
              title="Surveys Done"
              value="99"
              subtitle="This week"
              icon="assignment"
              color="#3b82f6"
              trend={8}
            />
            <MetricCard
              title="Locations"
              value="30"
              subtitle="This week"
              icon="location-on"
              color="#f59e0b"
              trend={-3}
            />
            <MetricCard
              title="Activity Hours"
              value="45.3"
              subtitle="This week"
              icon="schedule"
              color="#8b5cf6"
              trend={15}
            />
          </View>
        </View>

        {/* Chart Section */}
        <View style={styles.chartSection}>
          <Text style={styles.sectionTitle}>Daily Performance</Text>
          
          {/* Metric Selector */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.metricSelector}>
            {metrics.map((metric) => (
              <TouchableOpacity
                key={metric.key}
                style={[
                  styles.metricTab,
                  selectedMetric === metric.key && styles.selectedMetricTab,
                  { borderBottomColor: metric.color }
                ]}
                onPress={() => setSelectedMetric(metric.key)}
              >
                <Text style={[
                  styles.metricTabText,
                  selectedMetric === metric.key && styles.selectedMetricTabText
                ]}>
                  {metric.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Chart */}
          <SimpleBarChart 
            data={mockAnalyticsData.daily[selectedMetric]} 
            color={metrics.find(m => m.key === selectedMetric)?.color}
          />
        </View>

        {/* Performance Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Performance Summary</Text>
          
          <View style={styles.summaryCards}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Target Achievement</Text>
              <PerformanceRing percentage={88.5} color="#10b981" />
            </View>
            
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Completion Rate</Text>
              <PerformanceRing percentage={94.2} color="#3b82f6" />
            </View>
          </View>

          <View style={styles.insightsCard}>
            <MaterialIcons name="lightbulb" size={24} color="#f59e0b" />
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>Weekly Insights</Text>
              <Text style={styles.insightText}>
                Your best performing day was {mockAnalyticsData.weekly.topPerformingDay} with {mockAnalyticsData.weekly.averageEngagementPerLocation} average engagements per location.
              </Text>
            </View>
          </View>
        </View>

        {/* Recent Activities */}
        <View style={styles.activitiesSection}>
          <Text style={styles.sectionTitle}>Recent Activities</Text>
          
          {[
            { location: 'Shopping Mall A', time: '2 hours ago', people: 12, status: 'completed' },
            { location: 'Park Central', time: '4 hours ago', people: 8, status: 'completed' },
            { location: 'Office Complex B', time: '1 day ago', people: 15, status: 'completed' },
          ].map((activity, index) => (
            <View key={index} style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <MaterialIcons name="location-on" size={20} color="#2563eb" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityLocation}>{activity.location}</Text>
                <Text style={styles.activityDetails}>
                  {activity.people} people engaged • {activity.time}
                </Text>
              </View>
              <View style={[styles.statusBadge, styles.completedBadge]}>
                <Text style={styles.statusText}>✓</Text>
              </View>
            </View>
          ))}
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
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  exportButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 4,
    marginTop: 16,
    marginBottom: 24,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },
  selectedPeriod: {
    backgroundColor: '#2563eb',
  },
  periodText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  selectedPeriodText: {
    color: '#ffffff',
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
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricTrend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  metricTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 2,
  },
  metricSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  chartSection: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  metricSelector: {
    marginBottom: 20,
  },
  metricTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  selectedMetricTab: {
    borderBottomWidth: 2,
  },
  metricTabText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  selectedMetricTabText: {
    color: '#1f2937',
    fontWeight: '600',
  },
  chartContainer: {
    height: 160,
  },
  chart: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 24,
    borderRadius: 12,
    marginBottom: 8,
  },
  barLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  barValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  summarySection: {
    marginBottom: 24,
  },
  summaryCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  summaryCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
    textAlign: 'center',
  },
  ringContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentageText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  insightsCard: {
    backgroundColor: '#fffbeb',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  insightContent: {
    flex: 1,
    marginLeft: 12,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400e',
    marginBottom: 4,
  },
  insightText: {
    fontSize: 14,
    color: '#a16207',
    lineHeight: 20,
  },
  activitiesSection: {
    marginBottom: 32,
  },
  activityItem: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  activityIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#eff6ff',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityLocation: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 2,
  },
  activityDetails: {
    fontSize: 14,
    color: '#6b7280',
  },
  statusBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedBadge: {
    backgroundColor: '#dcfce7',
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#16a34a',
  },
});