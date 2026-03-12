import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login/Login';
import AdminHome from './Modules/Admin/AdminHome';
import ManageCategory from './Modules/Admin/Components/ManageCategory';
import ManageNurses from './Modules/Admin/Components/ManageNurses';
import ManagePatients from './Modules/Admin/Components/ManagePatients';
import PatientLogin from './Modules/Patient/Patientlogin';
import PatientHome from './Modules/Patient/PatientHome';
import ManageRequests from './Modules/Admin/Components/ManageRequests';
import NurseHomepage from './Modules/Nurse/NurseHome';
import ViewJobs from './Modules/Nurse/Components/ViewJobs';
import CompletedJobs from './Modules/Nurse/Components/CompletedJobs';
import History from './Modules/Patient/Components/History';
import Feedbacks from './Modules/Admin/Components/Feedbacks';
import NurseFeedbacks from './Modules/Nurse/Components/NurseFeedbacks';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/Login" />} /> 
        <Route path="/AdministrativeLogin" element={<Login />} />
        <Route path="/AdminHome" element={<AdminHome />} />
        <Route path="/AdminCategory" element={<ManageCategory />} />
        <Route path="/AdminNurses" element={<ManageNurses/>} />
        <Route path="/AdminPatients" element={<ManagePatients/>} />
        <Route path="/AdminRequests" element={<ManageRequests/>} />
        <Route path="/AdminFeedbacks" element={<Feedbacks/>} />
        <Route path="/Login" element={<PatientLogin/>} />
        <Route path="/PatientHome" element={<PatientHome/>} />
        <Route path="/PatientHistory" element={<History/>} />
        <Route path="/NurseHome" element={<NurseHomepage/>} />
        <Route path="/NurseJobs" element={<ViewJobs/>} />
        <Route path="/NurseCompletedJobs" element={<CompletedJobs/>} />
        <Route path="/NurseFeedbacks" element={<NurseFeedbacks />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
