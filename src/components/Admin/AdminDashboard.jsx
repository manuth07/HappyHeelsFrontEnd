import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AppContext from '../../Context/Context';

const AdminDashboard = () => {
    const { user } = useContext(AppContext);

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-12">
                    <h1>🏪 Admin Dashboard</h1>
                    <p className="text-muted">Welcome back, {user?.name}!</p>
                    
                    <div className="row mt-4">
                        {/* Products Management */}
                        <div className="col-md-4 mb-3">
                            <div className="card text-white bg-primary">
                                <div className="card-body">
                                    <h5 className="card-title">📦 Manage Products</h5>
                                    <p className="card-text">Add, edit, or remove products from your store</p>
                                    <Link to="/add_product" className="btn btn-light">
                                        Manage Products
                                    </Link>
                                </div>
                            </div>
                        </div>
                        
                        {/* User Management */}
                        <div className="col-md-4 mb-3">
                            <div className="card text-white bg-success">
                                <div className="card-body">
                                    <h5 className="card-title">👥 Manage Users</h5>
                                    <p className="card-text">View and manage customer accounts</p>
                                    <Link to="/admin/users" className="btn btn-light">
                                        View Users
                                    </Link>
                                </div>
                            </div>
                        </div>
                        
                        {/* Orders Management */}
                        <div className="col-md-4 mb-3">
                            <div className="card text-white bg-warning">
                                <div className="card-body">
                                    <h5 className="card-title">📋 View Orders</h5>
                                    <p className="card-text">See all customer orders and order history</p>
                                    <button className="btn btn-light" disabled>
                                        Coming Soon
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="row mt-4">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">Quick Stats</h5>
                                    <div className="row text-center">
                                        <div className="col-md-3">
                                            <h3>0</h3>
                                            <p className="text-muted">Total Products</p>
                                        </div>
                                        <div className="col-md-3">
                                            <h3>0</h3>
                                            <p className="text-muted">Total Users</p>
                                        </div>
                                        <div className="col-md-3">
                                            <h3>0</h3>
                                            <p className="text-muted">Total Orders</p>
                                        </div>
                                        <div className="col-md-3">
                                            <h3>₹0</h3>
                                            <p className="text-muted">Total Revenue</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;