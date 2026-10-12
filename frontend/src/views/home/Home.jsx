import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaFolderOpen, FaPlus, FaSignOutAlt, FaTrash } from "react-icons/fa";
import { GoGraph } from "react-icons/go";
import { useAuth } from "../../contexts/AuthContext";
import "./home.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Home = () => {
    const navigate = useNavigate();
    const { logout, user, token } = useAuth();
    console.log(user);

    const [projects, setProjects] = useState([]);
    const [invitations, setInvitations] = useState([]);
    const [inviteEmails, setInviteEmails] = useState({});
    const [invitationMessages, setInvitationMessages] = useState({});
    const [inviteMessages, setInviteMessages] = useState({});
    const [projectMessage, setProjectMessage] = useState("");
    const [projectToDelete, setProjectToDelete] = useState(null);
    const [deleteError, setDeleteError] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const cancelDeleteButtonRef = useRef(null);

    function navigateToProject(projectId) {
        navigate(`/project/${projectId}`);
    }

    function handleLogout() {
        logout();
        navigate("/login");
    }

    async function loadInvitations() {
        try {
            const response = await axios.get(`${API_BASE_URL}/projects/invitations/pending`, {
                headers: {
                    Authorization: ["Bearer", token].join(" "),
                },
            });
            setInvitations(response.data.data);
        } catch (error) {
            console.log(error);
        }
    }

    async function updateInvitation(invitationId, status) {
        try {
            await axios.patch(`${API_BASE_URL}/projects/invitations/${invitationId}`, { status }, {
                headers: {
                    Authorization: ["Bearer", token].join(" "),
                },
            });
            await loadInvitations();
            if (status === "accepted") {
                const response = await axios.get(`${API_BASE_URL}/projects/get-all`, {
                    headers: {
                        Authorization: ["Bearer", token].join(" "),
                    },
                });
                setProjects(response.data.data);
            }
            setInvitationMessages((previous) => ({
                ...previous,
                [invitationId]: `Invitation ${status}`,
            }));
        } catch (error) {
            setInvitationMessages((previous) => ({
                ...previous,
                [invitationId]: error.response?.data?.message || "Unable to update invitation",
            }));
        }
    }

    async function inviteUser(projectId) {
        try {
            await axios.post(`${API_BASE_URL}/projects/${projectId}/invitations`, {
                email: inviteEmails[projectId] || "",
            }, {
                headers: {
                    Authorization: ["Bearer", token].join(" "),
                },
            });
            setInviteEmails((previous) => ({ ...previous, [projectId]: "" }));
            setInviteMessages((previous) => ({
                ...previous,
                [projectId]: "Invitation sent",
            }));
        } catch (error) {
            setInviteMessages((previous) => ({
                ...previous,
                [projectId]: error.response?.data?.message || "Unable to send invitation",
            }));
        }
    }

    function requestDeleteProject(event, project) {
        event.stopPropagation();
        setDeleteError("");
        setProjectToDelete(project);
    }

    function closeDeleteModal() {
        if (!isDeleting) {
            setProjectToDelete(null);
            setDeleteError("");
        }
    }

    async function deleteProject() {
        if (!projectToDelete || isDeleting) return;

        setIsDeleting(true);
        setProjectMessage("");
        try {
            await axios.delete(`${API_BASE_URL}/projects/${projectToDelete._id}`, {
                headers: {
                    Authorization: ["Bearer", token].join(" "),
                },
            });
            setProjects((previous) => previous.filter((project) => project._id !== projectToDelete._id));
            setProjectToDelete(null);
            setProjectMessage("Project deleted successfully.");
        } catch (error) {
            setDeleteError(error.response?.data?.message || "Unable to delete project.");
        } finally {
            setIsDeleting(false);
        }
    }

    useEffect(() => {
        if (!projectToDelete) return undefined;

        cancelDeleteButtonRef.current?.focus();
        function handleEscape(event) {
            if (event.key === "Escape") {
                closeDeleteModal();
            }
        }

        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, [projectToDelete, isDeleting]);

    useEffect(() => {
        axios
            .get(`${API_BASE_URL}/projects/get-all`, {
                headers: {
                    Authorization: ["Bearer", token].join(" "),
                },
            })
            .then((response) => {
                setProjects(response.data.data);
            })
            .catch((error) => {
                console.log(error);
            });
        loadInvitations();
    }, [token]);

    return (
        <main className="home">
            <section className="home-section">
                <nav className="top-nav">
                    <div className="brand-lockup">
                        <div className="brand-mark"><span></span><span></span><span></span></div>
                        <div>
                            <strong>Code Reviewer</strong>
                            <small>AI project workspace</small>
                        </div>
                    </div>
                    <div className="nav-context">
                        <span className="nav-context-label">Workspace</span>
                        <span className="nav-divider"></span>
                        <span className="nav-current">Overview</span>
                    </div>
                    <div className="header-actions">
                        <div className="workspace-status">
                            <span className="status-dot"></span>
                            Workspace overview
                        </div>
                        <div className="profile-chip">
                            <span className="profile-avatar">{(user?.name || "U").charAt(0).toUpperCase()}</span>
                            <span className="profile-name">{user?.name || "User"}</span>
                        </div>
                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                            aria-label="Logout"
                        >
                            <FaSignOutAlt />
                            <span>Logout</span>
                        </button>
                    </div>
                </nav>

                <div className="dashboard-intro">
                    <div className="welcome">
                        <p className="eyebrow">Your workspace is ready</p>
                        <h1>Build, review,<br /><span>ship with confidence.</span></h1>
                        <p className="hero-copy">
                            A focused command center for your AI-assisted development projects.
                        </p>
                        <button
                            className="new-project-btn hero-cta"
                            onClick={() => navigate("/create-project")}
                        >
                            <FaPlus />
                            Create new project
                        </button>
                    </div>
                    <div className="hero-visual" aria-hidden="true">
                        <div className="visual-grid"></div>
                        <div className="visual-window">
                            <div className="window-bar"><i></i><i></i><i></i><span>workspace.ai</span></div>
                            <div className="window-body">
                                <span className="code-line line-long"></span>
                                <span className="code-line line-short"></span>
                                <span className="code-line line-medium"></span>
                                <span className="code-line line-accent"></span>
                                <span className="code-line line-long"></span>
                            </div>
                        </div>
                        <div className="visual-badge"><GoGraph /><span>AI workspace</span></div>
                    </div>
                </div>

                <div className="workspace-grid">
                    <section className="projects-panel">
                        {invitations.length > 0 && (
                            <div className="invitations-panel">
                                <div className="section-heading">
                                    <div>
                                        <p className="eyebrow">Shared with you</p>
                                        <h2>Pending invitations</h2>
                                    </div>
                                </div>
                                {invitations.map((invitation) => (
                                    <div className="invitation-row" key={invitation._id}>
                                        <div>
                                            <strong>{invitation.project?.name || "Project"}</strong>
                                            <span>Invited by {invitation.inviter?.name || invitation.inviter?.email}</span>
                                        </div>
                                        <div className="invitation-actions">
                                            <button type="button" onClick={() => updateInvitation(invitation._id, "accepted")}>Accept</button>
                                            <button type="button" onClick={() => updateInvitation(invitation._id, "rejected")}>Reject</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {Object.entries(invitationMessages).map(([invitationId, message]) => (
                            <p className="invitation-message" key={invitationId}>{message}</p>
                        ))}
                        <div className="section-heading">
                            <div>
                                <p className="eyebrow">Workspace library</p>
                                <h2>Your projects</h2>
                                <p>Pick up where you left off.</p>
                                {projectMessage && <p className="invitation-message">{projectMessage}</p>}
                            </div>
                            <button
                                className="new-project-btn"
                                onClick={() => navigate("/create-project")}
                            >
                                <FaPlus />
                                New project
                            </button>
                        </div>

                        {projects.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-illustration" aria-hidden="true">
                                    <div className="empty-folder"><FaFolderOpen /></div>
                                    <span className="empty-spark spark-one">+</span>
                                    <span className="empty-spark spark-two">·</span>
                                </div>
                                <div>
                                    <p className="eyebrow">Start your workspace</p>
                                    <h2>No projects yet</h2>
                                    <p>Create your first AI project and start collaborating.</p>
                                    <button
                                        className="new-project-btn"
                                        onClick={() => navigate("/create-project")}
                                    >
                                        <FaPlus />
                                        Create project
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="projects">
                                {projects.map((project) => (
                                    <div
                                        key={project._id}
                                        className="project-card"
                                        onClick={() => navigateToProject(project._id)}
                                    >
                                        <div className="project-card-header">
                                            <div className="folder-circle"><FaFolderOpen /></div>
                                            <span className="project-arrow">↗</span>
                                        </div>
                                        <div className="project-card-content">
                                            <span className="project-label">PROJECT</span>
                                            <h3>{project.name}</h3>
                                            <p>Click to open project</p>
                                        </div>
                                        <div className="project-card-footer">
                                            <span className="project-status"><i></i> Project workspace</span>
                                            <span className="card-dots">•••</span>
                                        </div>
                                        {String(project.owner) === String(user?.id) && (
                                            <div
                                                className="invite-control"
                                                onClick={(event) => event.stopPropagation()}
                                            >
                                                <input
                                                    type="email"
                                                    placeholder="Teammate email"
                                                    value={inviteEmails[project._id] || ""}
                                                    onChange={(event) => setInviteEmails((previous) => ({
                                                        ...previous,
                                                        [project._id]: event.target.value,
                                                    }))}
                                                />
                                                <button type="button" onClick={() => inviteUser(project._id)}>Invite</button>
                                                <button
                                                    type="button"
                                                    onClick={(event) => requestDeleteProject(event, project)}
                                                >
                                                    Delete
                                                </button>
                                                {inviteMessages[project._id] && (
                                                    <p className="invitation-message">{inviteMessages[project._id]}</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </section>
            {projectToDelete && (
                <div className="delete-modal-backdrop">
                    <div
                        className="delete-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-project-title"
                        aria-describedby="delete-project-description"
                    >
                        <div className="delete-modal-icon" aria-hidden="true">
                            <FaTrash />
                        </div>
                        <h2 id="delete-project-title">Delete Project?</h2>
                        <p id="delete-project-description">
                            Are you sure you want to permanently delete this project? This action cannot be undone.
                        </p>
                        {deleteError && <p className="delete-modal-error" role="alert">{deleteError}</p>}
                        <div className="delete-modal-actions">
                            <button
                                type="button"
                                className="delete-modal-cancel"
                                onClick={closeDeleteModal}
                                disabled={isDeleting}
                                ref={cancelDeleteButtonRef}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="delete-modal-confirm"
                                onClick={deleteProject}
                                disabled={isDeleting}
                            >
                                {isDeleting ? "Deleting..." : "Delete Project"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Home;