import { MdAddBox } from "react-icons/md";
import { RiAdminFill } from "react-icons/ri";
import { PiStudentFill } from "react-icons/pi";
import { useNavigate } from "react-router-dom";
import '../styles/Admin.css';

function Admin(){

    const navigate = useNavigate();

    const admin_page_cards = [
        {
            id : 1,
            section : "Student Actions",
            title : "Add Student",
            icon1 : <MdAddBox />,
            icon2 : <PiStudentFill />,
            path: "/add-student"
        },
        {
            id : 2,
            section : "Student Actions",
            title : "Delete Students",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 3,
            section : "Student Actions",
            title : "View Students",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 4,
            section : "Student Actions",
            title : "Update Students",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 5,
            section : "Student Actions",
            title : "Search Students",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 6,
            section : "Course Actions",
            title : "Add Courses",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 7,
            section : "Course Actions",
            title : "Delete Courses",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 8,
            section : "Course Actions",
            title : "View Courses",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 9,
            section : "Course Actions",
            title : "Search Courses",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 10,
            section : "Course Actions",
            title : "Update Courses",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 11,
            section : "Staff Actions",
            title : "Add Staff",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 12,
            section : "Staff Actions",
            title : "Delete Staff",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 13,
            section : "Staff Actions",
            title : "View Staff",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 14,
            section : "Staff Actions",
            title : "Search Staff",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
        {
            id : 15,
            section : "Staff Actions",
            title : "Update Staff",
            icon1 : <RiAdminFill />,
            icon2 : <PiStudentFill />,
            path: "/admin"
        },
    ];

    const sections = ["Student Actions", "Course Actions", "Staff Actions"];

    return(
        <>
        {sections.map((section) => (
            <div key={section} className="admin-page-section">
                <h2 className="admin-page-header">{section}</h2>
                <div className="admin-page-cards">
                    
                    {admin_page_cards.filter(card => card.section === section).map((card) => (
                        <div className="admin-page-card" key={card.id} onClick={() => navigate(card.path)}>
                            <div className="admin-page-card-icons">
                                {card.icon1}
                                {card.icon2}
                            </div>
                            <div className="admin-page-card-title">
                                {card.title}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ))}
        </>
    );
}

export default Admin;