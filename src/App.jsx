import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Component/pages/Home";
import Courses from "./Component/pages/Courses";
import MyCourses from "./Component/pages/MyCourses";
import Detail from "./Component/pages/Detail";
import Register from "./Component/pages/Register";
import CoursesEnrolled from "./Component/pages/CoursesCard";
import WatchCourse from "./Component/Account/WatchCourse";
import Login from "./Component/pages/Login";
import Header from "./Component/Common/Header";
import Footer from "./Component/Common/Footer";
import Layout from "./Component/Common/Layout";
import Registration from "./Component/pages/Registration";
import Library from "./Component/pages/Library";
import CoursesCard from "./Component/pages/CoursesCard";
import AutoSlider from "./Component/pages/AutoSlider";
import Dashboard from "./Component/pages/Dashboard";
import Navbar from "./Component/pages/Navbar";
import Profile from "./Component/pages/Profile";
import Attendance from "./Component/pages/Attendance";
import Dashboard1 from "./Component/pages/Dashboard1";
import AuthProvider from "../src/Contexts/AuthContext";
import Classes from "./Component/pages/Classes";
import AddCoursespage from "./Component/pages/AddCoursePage";
import Cart from "./Component/pages/Cart";
import CourseCard from "./Component/pages/CoursesCard";
import StudentDashboard from "./Component/pages/StudentDashboard";
import CourseDetail from "./Component/pages/CourseDetail";
import CBTExam from "./Component/pages/CBTExam";


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/Register" element={<Register />} />
            <Route path="/MyCourses" element={<MyCourses />} />
            <Route path="/WatchCourse" element={<WatchCourse />} />
            <Route path="/Detail" element={<Detail />} />
            <Route path="/CoursesEnrolled" element={<CoursesEnrolled />} />
            <Route path="/Registration" element={<Registration />} />
            <Route path="/Library" element={<Library />} />
            <Route path="/MyCourses" element={<MyCourses />} />
            <Route path="/Courses" element={<Courses />} />
            <Route path="/CoursesCard" element={<CoursesCard />} />
            <Route path="/AutoSlider" element={<AutoSlider />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/Navbar" element={<Navbar />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="/Attendance" element={<Attendance />} />
            <Route path="/Dashboard1" element={<Dashboard1 />} />
            <Route path="/Classes" element={<Classes />} />
            <Route path="/AddCoursespage" element={<AddCoursespage />} />
            <Route path="/Cart" element={<Cart />} />
            <Route path="/CourseCard" element={<CourseCard />} />
            <Route path="/StudentDashboard" element={<StudentDashboard />} />
            <Route path="/CourseDetail/:id" element={<CourseDetail />} />
            <Route path="/CBTExam" element={<CBTExam />} />
           
        
            <Route path="/Login" element={<Login />} />
            <Route path="/Header" element={<Header />} />
            <Route path="/Footer" element={<Footer />} />
            <Route path="/Layout" element={<Layout />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
