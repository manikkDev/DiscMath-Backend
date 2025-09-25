class User {
  constructor(data) {
    this.id = data.id || null;
    this.email = data.email;
    this.password = data.password;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.role = data.role || "student";
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    this.lastLogin = data.lastLogin || null;
    this.profile = data.profile || {
      avatar: null,
      bio: null,
      preferences: {
        theme: "light",
        notifications: true,
        language: "en",
      },
    };
    this.progress = data.progress || {
      completedLessons: [],
      currentLevel: 1,
      totalPoints: 0,
      achievements: [],
    };
  }

  // Convert to plain object for Firestore
  toFirestore() {
    const data = { ...this };
    delete data.id; // Firestore handles ID separately
    return data;
  }

  // Create from Firestore document
  static fromFirestore(doc) {
    if (!doc.exists) {
      return null;
    }

    const data = doc.data();
    return new User({
      id: doc.id,
      ...data,
    });
  }

  // Validation methods
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validatePassword(password) {
    // At least 4 characters
    return password && password.length >= 4;
  }

  static validateName(name) {
    return name && name.trim().length >= 2 && name.trim().length <= 50;
  }

  // Get full name
  getFullName() {
    return `${this.firstName} ${this.lastName}`.trim();
  }

  // Get user display data (without sensitive information)
  getPublicData() {
    return {
      id: this.id,
      email: this.email,
      firstName: this.firstName,
      lastName: this.lastName,
      fullName: this.getFullName(),
      role: this.role,
      isActive: this.isActive,
      createdAt: this.createdAt,
      lastLogin: this.lastLogin,
      profile: this.profile,
      progress: this.progress,
    };
  }

  // Update user data
  update(data) {
    const allowedFields = [
      "firstName",
      "lastName",
      "profile",
      "progress",
      "lastLogin",
      "isActive",
    ];

    allowedFields.forEach((field) => {
      if (data[field] !== undefined) {
        this[field] = data[field];
      }
    });

    this.updatedAt = new Date();
  }

  // Check if user has specific role
  hasRole(role) {
    return this.role === role;
  }

  // Check if user is admin
  isAdmin() {
    return this.role === "admin";
  }

  // Check if user is instructor
  isInstructor() {
    return this.role === "instructor";
  }

  // Check if user is student
  isStudent() {
    return this.role === "student";
  }
}

module.exports = User;
