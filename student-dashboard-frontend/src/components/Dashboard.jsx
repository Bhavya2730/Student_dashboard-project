import { useState, useEffect } from 'react';
import { Users, TrendingUp, Award, Calendar, Upload, Search, Filter, BarChart3, PieChart, LineChart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell, Pie, AreaChart, Area } from 'recharts';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Real data state
  const [dashboardData, setDashboardData] = useState({
    kpiData: { totalStudents: 0, averageScore: 0, passRate: 0, attendance: 0 },
    subjectData: [],
    performanceData: [],
    gradeDistribution: [],
    recentStudents: []
  });

  // API base URL - adjust this to match your backend
  const API_BASE = 'http://localhost:5000/api'; // Change this to your backend URL

  // API functions
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Use your actual analytics endpoint
      const response = await fetch(`${API_BASE}/analytics/dashboard`);
      const data = await response.json();

      // Map your backend data to frontend format
      const mappedData = {
        kpiData: {
          totalStudents: data.totalStudents || 0,
          averageScore: data.averageScore || 0,
          passRate: data.passPercentage || 0,
          attendance: data.attendancePercentage || 0
        },
        subjectData: data.subjectWiseScores?.map((subject, index) => ({
          subject: subject.subject,
          average: subject.averageScore,
          students: 45, // You might want to add this to your backend
          color: ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'][index % 6]
        })) || [],
        performanceData: [
          { month: 'Jan', average: 72 }, { month: 'Feb', average: 75 }, 
          { month: 'Mar', average: 78 }, { month: 'Apr', average: 76 }, 
          { month: 'May', average: 81 }, { month: 'Jun', average: data.averageScore || 78.5 }
        ], // You might want to add monthly trends to your backend
        gradeDistribution: [
          { name: 'A+', value: 25, color: '#10B981' }, { name: 'A', value: 35, color: '#3B82F6' },
          { name: 'B+', value: 28, color: '#8B5CF6' }, { name: 'B', value: 18, color: '#F59E0B' },
          { name: 'C', value: 12, color: '#EF4444' }
        ], // You might want to add grade distribution to your backend
        recentStudents: data.topStudents?.map(student => ({
          id: student._id,
          name: student.name,
          class: student.rollNumber ? `Class ${student.rollNumber.substring(0, 2)}` : 'N/A',
          score: student.averagePercentage,
          trend: 'up', // You might want to calculate trends
          attendance: 90 // You might want to add individual attendance
        })) || []
      };

      setDashboardData(mappedData);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data');
      // Keep mock data as fallback
      setDashboardData({
        kpiData: { totalStudents: 156, averageScore: 78.5, passRate: 89.7, attendance: 92.3 },
        subjectData: [
          { subject: 'Math', average: 82, students: 45, color: '#3B82F6' },
          { subject: 'Physics', average: 75, students: 42, color: '#8B5CF6' },
          { subject: 'Chemistry', average: 79, students: 38, color: '#10B981' },
          { subject: 'Biology', average: 85, students: 31, color: '#F59E0B' },
          { subject: 'English', average: 88, students: 50, color: '#EF4444' },
          { subject: 'History', average: 76, students: 28, color: '#06B6D4' }
        ],
        performanceData: [
          { month: 'Jan', average: 72 }, { month: 'Feb', average: 75 }, 
          { month: 'Mar', average: 78 }, { month: 'Apr', average: 76 }, 
          { month: 'May', average: 81 }, { month: 'Jun', average: 78.5 }
        ],
        gradeDistribution: [
          { name: 'A+', value: 25, color: '#10B981' }, { name: 'A', value: 35, color: '#3B82F6' },
          { name: 'B+', value: 28, color: '#8B5CF6' }, { name: 'B', value: 18, color: '#F59E0B' },
          { name: 'C', value: 12, color: '#EF4444' }
        ],
        recentStudents: [
          { id: 1, name: 'Aarav Sharma', class: '10-A', score: 92, trend: 'up', attendance: 95 },
          { id: 2, name: 'Priya Patel', class: '10-B', score: 88, trend: 'up', attendance: 88 },
          { id: 3, name: 'Rohan Gupta', class: '10-A', score: 75, trend: 'down', attendance: 82 },
          { id: 4, name: 'Sneha Reddy', class: '10-C', score: 95, trend: 'up', attendance: 97 },
          { id: 5, name: 'Arjun Singh', class: '10-B', score: 82, trend: 'same', attendance: 90 }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const uploadCSV = async (file) => {
    const formData = new FormData();
    formData.append('csvFile', file);
    
    try {
      const response = await fetch(`${API_BASE}/marks/upload`, {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        alert('CSV uploaded successfully!');
        fetchDashboardData(); // Refresh data
      } else {
        alert('Failed to upload CSV');
      }
    } catch (err) {
      console.error('Upload error:', err);
      alert('Upload failed');
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Sample data (keeping as fallback)
  const { kpiData, subjectData, performanceData, gradeDistribution, recentStudents } = dashboardData;

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    navbar: {
      backgroundColor: 'white',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      borderBottom: '1px solid #e5e7eb'
    },
    navContainer: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: '4rem'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    logoIcon: {
      padding: '0.5rem',
      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      borderRadius: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    logoText: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    logoSubtext: {
      fontSize: '0.75rem',
      color: '#6b7280',
      margin: 0
    },
    navTabs: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem'
    },
    navTab: {
      padding: '0.5rem 1rem',
      borderRadius: '0.5rem',
      fontWeight: '500',
      transition: 'all 0.2s',
      border: 'none',
      cursor: 'pointer'
    },
    navTabActive: {
      backgroundColor: '#e0e7ff',
      color: '#3730a3'
    },
    navTabInactive: {
      backgroundColor: 'transparent',
      color: '#6b7280'
    },
    uploadBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '0.5rem',
      border: 'none',
      cursor: 'pointer',
      fontWeight: '500',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.2s'
    },
    main: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '2rem 1rem'
    },
    header: {
      marginBottom: '2rem'
    },
    headerTitle: {
      fontSize: '1.875rem',
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: '0.5rem'
    },
    headerSubtitle: {
      color: '#6b7280'
    },
    kpiGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    kpiCard: {
      backgroundColor: 'white',
      borderRadius: '1rem',
      padding: '1.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s',
      position: 'relative',
      overflow: 'hidden'
    },
    kpiCardContent: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    kpiValue: {
      fontSize: '1.875rem',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0.25rem 0'
    },
    kpiTitle: {
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#6b7280',
      marginBottom: '0.25rem'
    },
    kpiIcon: {
      padding: '0.75rem',
      borderRadius: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    chartsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '2rem',
      marginBottom: '2rem'
    },
    chartCard: {
      backgroundColor: 'white',
      borderRadius: '1rem',
      padding: '1.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s'
    },
    chartHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '1.5rem'
    },
    chartTitle: {
      fontSize: '1.125rem',
      fontWeight: '600',
      color: '#111827'
    },
    bottomGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: '2rem'
    },
    studentsCard: {
      backgroundColor: 'white',
      borderRadius: '1rem',
      padding: '1.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    studentItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem',
      backgroundColor: '#f9fafb',
      borderRadius: '0.75rem',
      marginBottom: '0.75rem',
      transition: 'all 0.2s'
    },
    studentAvatar: {
      width: '2.5rem',
      height: '2.5rem',
      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: '600',
      fontSize: '0.875rem'
    },
    searchInput: {
      padding: '0.5rem 0.75rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      fontSize: '0.875rem',
      outline: 'none'
    },
    trendBadge: {
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: '500'
    },
    quickActions: {
      background: 'linear-gradient(135deg, #f0f4ff 0%, #e0e7ff 100%)',
      borderRadius: '1rem',
      padding: '1.5rem',
      border: '1px solid #c7d2fe',
      marginTop: '2rem'
    },
    actionGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '1rem',
      marginTop: '1rem'
    },
    actionBtn: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '1rem',
      backgroundColor: 'white',
      borderRadius: '0.75rem',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
    }
  };

  const KPICard = ({ title, value, icon: Icon, color, trend }) => {
    const iconColors = {
      blue: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
      green: 'linear-gradient(135deg, #10B981 0%, #047857 100%)',
      purple: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
      orange: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)'
    };

    return (
      <div 
        style={{
          ...styles.kpiCard,
          ':hover': { boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }
        }}
        onMouseEnter={(e) => e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}
        onMouseLeave={(e) => e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
      >
        <div style={styles.kpiCardContent}>
          <div>
            <p style={styles.kpiTitle}>{title}</p>
            <p style={styles.kpiValue}>{value}</p>
            {trend && (
              <div style={{ marginTop: '1rem' }}>
                <span style={{
                  ...styles.trendBadge,
                  backgroundColor: trend === 'up' ? '#dcfce7' : '#fee2e2',
                  color: trend === 'up' ? '#166534' : '#dc2626'
                }}>
                  {trend === 'up' ? '↗ +5.2%' : '↘ -2.1%'}
                </span>
              </div>
            )}
          </div>
          <div style={{
            ...styles.kpiIcon,
            background: iconColors[color]
          }}>
            <Icon size={24} color="white" />
          </div>
        </div>
      </div>
    );
  };

  const Navigation = () => (
    <nav style={styles.navbar}>
      <div style={styles.navContainer}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>
            <Award size={24} color="white" />
          </div>
          <div>
            <h1 style={styles.logoText}>EduDash</h1>
            <p style={styles.logoSubtext}>Student Performance Analytics</p>
          </div>
        </div>
        
        <div style={styles.navTabs}>
          {['dashboard', 'students', 'marks', 'analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                ...styles.navTab,
                ...(activeTab === tab ? styles.navTabActive : styles.navTabInactive)
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab) {
                  e.target.style.backgroundColor = '#f9fafb';
                  e.target.style.color = '#111827';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab) {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#6b7280';
                }
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
          
          <button 
            style={styles.uploadBtn}
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = '.csv';
              input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) uploadCSV(file);
              };
              input.click();
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)';
              e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)';
              e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            }}
          >
            <Upload size={16} />
            <span>Upload CSV</span>
          </button>
        </div>
      </div>
    </nav>
  );

  const DashboardContent = () => (
    <div>
      {/* KPI Cards */}
      <div style={styles.kpiGrid}>
        <KPICard
          title="Total Students"
          value={kpiData.totalStudents.toLocaleString()}
          icon={Users}
          trend="up"
          color="blue"
        />
        <KPICard
          title="Average Score"
          value={`${kpiData.averageScore}%`}
          icon={TrendingUp}
          trend="up"
          color="green"
        />
        <KPICard
          title="Pass Rate"
          value={`${kpiData.passRate}%`}
          icon={Award}
          trend="up"
          color="purple"
        />
        <KPICard
          title="Attendance"
          value={`${kpiData.attendance}%`}
          icon={Calendar}
          color="orange"
        />
      </div>

      {/* Charts Section */}
      <div style={styles.chartsGrid}>
        {/* Subject Performance */}
        <div 
          style={styles.chartCard}
          onMouseEnter={(e) => e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}
          onMouseLeave={(e) => e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
        >
          <div style={styles.chartHeader}>
            <h3 style={styles.chartTitle}>Subject Performance</h3>
            <BarChart3 size={20} color="#9ca3af" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="subject" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
                }} 
              />
              <Bar dataKey="average" radius={[4, 4, 0, 0]}>
                {subjectData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Trend */}
        <div 
          style={styles.chartCard}
          onMouseEnter={(e) => e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}
          onMouseLeave={(e) => e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
        >
          <div style={styles.chartHeader}>
            <h3 style={styles.chartTitle}>Performance Trend</h3>
            <LineChart size={20} color="#9ca3af" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorAverage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="average" 
                stroke="#3B82F6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorAverage)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}
      <div style={styles.bottomGrid}>
        {/* Grade Distribution */}
        <div style={styles.chartCard}>
          <div style={styles.chartHeader}>
            <h3 style={styles.chartTitle}>Grade Distribution</h3>
            <PieChart size={20} color="#9ca3af" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <RechartsPieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {gradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </RechartsPieChart>
          </ResponsiveContainer>
          <div style={{ marginTop: '1rem' }}>
            {gradeDistribution.map((grade, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ 
                    width: '12px', 
                    height: '12px', 
                    borderRadius: '50%', 
                    backgroundColor: grade.color 
                  }}></div>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>Grade {grade.name}</span>
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{grade.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Students */}
        <div style={styles.studentsCard}>
          <div style={styles.chartHeader}>
            <h3 style={styles.chartTitle}>Recent Student Activity</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Search size={16} color="#9ca3af" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={styles.searchInput}
              />
            </div>
          </div>
          
          <div>
            {recentStudents.map((student) => (
              <div 
                key={student.id} 
                style={styles.studentItem}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#f9fafb'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={styles.studentAvatar}>
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '600', color: '#111827', margin: 0 }}>{student.name}</h4>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>Class {student.class}</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#111827', margin: 0 }}>{student.score}%</p>
                    <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>Score</p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#111827', margin: 0 }}>{student.attendance}%</p>
                    <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>Attendance</p>
                  </div>
                  <div style={{
                    ...styles.trendBadge,
                    backgroundColor: student.trend === 'up' ? '#dcfce7' : student.trend === 'down' ? '#fee2e2' : '#f3f4f6',
                    color: student.trend === 'up' ? '#166534' : student.trend === 'down' ? '#dc2626' : '#374151'
                  }}>
                    {student.trend === 'up' ? '↗ Improving' :
                     student.trend === 'down' ? '↘ Declining' : '→ Stable'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.quickActions}>
        <h3 style={{ ...styles.chartTitle, marginBottom: 0 }}>Quick Actions</h3>
        <div style={styles.actionGrid}>
          {[
            { label: 'Add Student', icon: Users, color: '#3B82F6' },
            { label: 'Record Marks', icon: Award, color: '#10B981' },
            { label: 'Take Attendance', icon: Calendar, color: '#8B5CF6' },
            { label: 'Generate Report', icon: BarChart3, color: '#F59E0B' }
          ].map((action, index) => (
            <button
              key={index}
              style={styles.actionBtn}
              onMouseEnter={(e) => {
                e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <action.icon size={24} color={action.color} />
              <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>
                {action.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <Navigation />
      
      <main style={styles.main}>
        <div style={styles.header}>
          <h2 style={styles.headerTitle}>
            {activeTab === 'dashboard' ? 'Performance Overview' : 
             activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </h2>
          <p style={styles.headerSubtitle}>
            {activeTab === 'dashboard' ? 'Monitor and analyze student performance across all metrics' :
             `Manage ${activeTab} data and analytics`}
          </p>
        </div>

        {activeTab === 'dashboard' && <DashboardContent />}
        
        {activeTab !== 'dashboard' && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            padding: '2rem',
            textAlign: 'center'
          }}>
            <div style={{
              width: '4rem',
              height: '4rem',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem'
            }}>
              <Filter size={32} color="white" />
            </div>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: '#111827',
              marginBottom: '0.5rem'
            }}>
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Management
            </h3>
            <p style={{
              color: '#6b7280',
              marginBottom: '1.5rem'
            }}>
              This section will contain {activeTab} management features including CRUD operations, 
              filtering, and detailed analytics.
            </p>
            <button style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              Coming Soon
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;