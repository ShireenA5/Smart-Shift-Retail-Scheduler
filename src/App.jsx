import React, { useState, useRef } from 'react';

export default function App() {
  // --- STATE MANAGEMENT (Application Memory) ---
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [shift, setShift] = useState('Morning');
  const [wage, setWage] = useState('');
  const [hours, setHours] = useState('');

  // Ref hook to cleanly link the custom load button to a hidden file input
  const fileInputRef = useRef(null);

  // --- 2. SMART RULES ENGINE (Automated Logic) ---
  // Rule 1 (Budget Cap): Calculate real-time cumulative labor cost
  const totalDailyCost = employees.reduce((sum, emp) => sum + (emp.wage * emp.hours), 0);
  const isOverBudget = totalDailyCost > 500;

  // --- 4. FOOLPROOF FORMS (Input Validation Logic) ---
  // Disables submission if fields are blank, or data defies real-world limits
  const isFormValid = name.trim() !== '' && parseFloat(wage) > 0 && parseFloat(hours) > 0;

  // --- ACTION HANDLERS ---
  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!isFormValid) return; // Safeguard guard-rail

    const newEmployee = {
      id: Date.now(), // Unique ID for React mapping keys
      name: name.trim(),
      shift: shift,
      wage: parseFloat(wage),
      hours: parseFloat(hours),
      cost: parseFloat(wage) * parseFloat(hours)
    };

    setEmployees([...employees, newEmployee]);

    // Clear form inputs immediately after successful tracking
    setName('');
    setShift('Morning');
    setWage('');
    setHours('');
  };

  // 5. Reset Button function with a clean safety prompt
  const handleReset = () => {
    if (window.confirm('Are you sure you want to completely wipe the current schedule?')) {
      setEmployees([]);
    }
  };

  // 3. Save Feature: Serializes state array down into a downloaded static JSON text file
  const handleSave = () => {
    if (employees.length === 0) {
      alert('There is no schedule data to save yet!');
      return;
    }
    const dataStr = JSON.stringify(employees, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'retail-shift-schedule.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  // 3. Load Feature: Parses a local JSON file back into active state memory 
  const handleLoad = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsedData = JSON.parse(event.target.result);
        if (Array.isArray(parsedData)) {
          setEmployees(parsedData);
        } else {
          alert('Format Error: The uploaded file structure is invalid.');
        }
      } catch (err) {
        alert('Parsing Error: Could not read file. Please ensure it is a valid .json save.');
      }
    };
    reader.readAsText(file);
    e.target.value = null; // Clear current selection cache
  };

  // --- UI RENDERING LAYOUT ---
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '1100px', margin: '0 auto', padding: '20px', color: '#1f2937' }}>
      
      {/* HEADER BAR & PROJECT HEADER */}
      <header style={{ marginBottom: '25px', borderBottom: '3px solid #3b82f6', paddingBottom: '10px' }}>
        <h1 style={{ margin: '0', color: '#1e3a8a', fontSize: '28px' }}>🚀 The Smart Shift Retail Scheduler</h1>
        <p style={{ margin: '5px 0 0 0', color: '#4b5563', fontSize: '15px' }}>AP Computer Science Principles Capstone Application</p>
      </header>

      {/* 6. THE 3-STEP MINI-GUIDE */}
      <section style={{ backgroundColor: '#eff6ff', padding: '15px', borderRadius: '8px', marginBottom: '25px', border: '1px solid #bfdbfe' }}>
        <h2 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#1d4ed8', display: 'flex', alignItems: 'center', gap: '6px' }}>
          📖 How to Use This App
        </h2>
        <ol style={{ margin: '0', paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6', color: '#1e40af' }}>
          <li><strong>Input Staff Details:</strong> Provide employee name, assign their working shift, set their wage, and determine planned hours.</li>
          <li><strong>Monitor Smart Indicators:</strong> Look out for budget constraint banners at the top and explicit red alert cards for individuals.</li>
          <li><strong>Download or Upload:</strong> Use the action controls to preserve your schedule file locally or restore previous configurations.</li>
        </ol>
      </section>

      {/* 5. THE 3-SECOND RULE: Split-Column Design Grid */}
      <main style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        
        {/* LEFT COMPONENT COLUMN: INPUT PANEL */}
        <div style={{ flex: '1', minWidth: '320px', backgroundColor: '#f9fafb', padding: '20px', borderRadius: '8px', border: '1px solid #e5e7eb', height: 'fit-content' }}>
          <h3 style={{ margin: '0 0 15px 0', borderBottom: '2px solid #e5e7eb', paddingBottom: '5px', color: '#374151' }}>✍️ Input Panel</h3>
          
          <form onSubmit={handleAddEmployee} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '5px', fontSize: '14px' }}>Employee Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="e.g. Alex Rivera"
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #d1d5db' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '5px', fontSize: '14px' }}>Preferred Shift</label>
              <select 
                value={shift} 
                onChange={(e) => setShift(e.target.value)}
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #d1d5db', backgroundColor: '#fff' }}
              >
                <option value="Morning">Morning Shift (6:00 AM - 2:00 PM)</option>
                <option value="Evening">Evening Shift (2:00 PM - 10:00 PM)</option>
              </select>
            </div>
            
            {/* 4. FOOLPROOF FORMS: Native HTML constraint parameters */}
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '5px', fontSize: '14px' }}>Hourly Wage ($/hr)</label>
              <input 
                type="number" 
                min="0.01" 
                step="0.01"
                value={wage} 
                onChange={(e) => setWage(e.target.value)} 
                placeholder="e.g. 15.50"
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #d1d5db' }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '5px', fontSize: '14px' }}>Scheduled Hours</label>
              <input 
                type="number" 
                min="0.1" 
                step="0.1"
                value={hours} 
                onChange={(e) => setHours(e.target.value)} 
                placeholder="e.g. 35"
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #d1d5db' }}
              />
            </div>
            
            <button 
              type="submit" 
              disabled={!isFormValid}
              style={{ 
                padding: '12px', 
                backgroundColor: isFormValid ? '#2563eb' : '#9ca3af', 
                color: 'white', 
                border: 'none', 
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: isFormValid ? 'pointer' : 'not-allowed',
                transition: 'background-color 0.2s'
              }}>
              ➕ Add Shift to Schedule
            </button>
          </form>

          <hr style={{ margin: '25px 0', border: '0', borderTop: '2px dashed #e5e7eb' }} />

          {/* 3. DATA PERSISTENCE & CONTEXT INTERACTION SUITE */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button onClick={handleSave} style={{ padding: '10px', cursor: 'pointer', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: '500' }}>
              💾 Save Data (.json)
            </button>
            <button onClick={() => fileInputRef.current.click()} style={{ padding: '10px', cursor: 'pointer', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: '500' }}>
              📂 Load Data (.json)
            </button>
            
            {/* Hidden Input element that bridges load operations seamlessly */}
            <input 
              type="file" 
              accept=".json" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleLoad} 
            />
            
            <button onClick={handleReset} style={{ padding: '10px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
              🚨 Reset Board
            </button>
          </div>
        </div>

        {/* RIGHT COMPONENT COLUMN: OUTPUT PANEL */}
        <div style={{ flex: '2', minWidth: '340px', padding: '20px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#fff' }}>
          <h3 style={{ margin: '0 0 15px 0', borderBottom: '2px solid #e5e7eb', paddingBottom: '5px', color: '#374151' }}>📊 Output Panel (Daily Schedule)</h3>
          
          {/* Smart Rule 2 UI element: Global aggregate flag bar */}
          <div style={{ 
            padding: '15px', 
            marginBottom: '20px', 
            borderRadius: '6px',
            backgroundColor: isOverBudget ? '#fef2f2' : '#f0fdf4',
            border: `1px solid ${isOverBudget ? '#fca5a5' : '#bbf7d0'}`,
            transition: 'all 0.2s ease-in-out'
          }}>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: isOverBudget ? '#991b1b' : '#166534' }}>
              Total Labor Cost: ${totalDailyCost.toFixed(2)}
            </div>
            {isOverBudget && (
              <p style={{ color: '#b91c1c', margin: '6px 0 0 0', fontSize: '14px', fontWeight: '500' }}>
                ⚠️ Warning: Daily operation limit of <strong>$500.00</strong> exceeded! Scale back scheduled workloads.
              </p>
            )}
          </div>

          {/* DYNAMIC LIST FEED */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {employees.length === 0 ? (
              <p style={{ color: '#9ca3af', fontStyle: 'italic', textAlign: 'center', marginTop: '40px' }}>
                No active staff shifts logged. Complete the input panel to update tracking analytics.
              </p>
            ) : (
              employees.map(emp => {
                // Smart Rule 1 UI element: Contextual Individual Card Assessment
                const isOvertime = emp.hours > 40;
                
                return (
                  <div key={emp.id} style={{ 
                    padding: '15px', 
                    borderRadius: '6px', 
                    border: isOvertime ? '2px solid #ef4444' : '1px solid #e5e7eb',
                    backgroundColor: isOvertime ? '#fff5f5' : '#f9fafb',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
                    position: 'relative'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <h4 style={{ margin: '0', fontSize: '16px', color: '#111827' }}>{emp.name}</h4>
                      <span style={{ fontSize: '12px', padding: '3px 8px', borderRadius: '12px', fontWeight: '600', backgroundColor: emp.shift === 'Morning' ? '#fef3c7' : '#e0e7ff', color: emp.shift === 'Morning' ? '#92400e' : '#3730a3' }}>
                        {emp.shift} Shift
                      </span>
                    </div>

                    <p style={{ margin: '0 0 6px 0', fontSize: '14px', color: '#4b5563' }}>
                      Rate: ${emp.wage.toFixed(2)}/hr | Target Time: {emp.hours} Hours
                    </p>
                    <p style={{ margin: '0', fontWeight: '700', fontSize: '14px', color: '#1f2937' }}>
                      Shift Cost: ${(emp.wage * emp.hours).toFixed(2)}
                    </p>
                    
                    {isOvertime && (
                      <div style={{ color: '#b91c1c', fontWeight: 'bold', margin: '10px 0 0 0', fontSize: '12px', backgroundColor: '#fee2e2', padding: '6px 12px', borderRadius: '4px', border: '1px solid #fca5a5', display: 'inline-block' }}>
                        ⚠️ MAX HOURS EXCEEDED (Overtime Trigger)
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

      </main>
    </div>
  );
}