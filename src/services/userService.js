const { getFirestore } = require("../config/firebase");
const User = require("../models/User");

class UserService {
  constructor() {
    this.db = getFirestore();
    this.collection = "users";
  }

  // Create a new user
  async createUser(userData) {
    try {
      const user = new User(userData);

      // Validate user data
      if (!User.validateEmail(user.email)) {
        throw new Error("Invalid email format");
      }

      if (!User.validateName(user.firstName)) {
        throw new Error("Invalid first name");
      }

      if (!User.validateName(user.lastName)) {
        throw new Error("Invalid last name");
      }

      // Add user to Firestore
      const docRef = await this.db
        .collection(this.collection)
        .add(user.toFirestore());

      // Return user with ID
      user.id = docRef.id;
      return user.getPublicData();
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  }

  // Find user by email
  async findUserByEmail(email) {
    try {
      const snapshot = await this.db
        .collection(this.collection)
        .where("email", "==", email.toLowerCase())
        .limit(1)
        .get();

      if (snapshot.empty) {
        return null;
      }

      const doc = snapshot.docs[0];
      return User.fromFirestore(doc);
    } catch (error) {
      console.error("Error finding user by email:", error);
      throw error;
    }
  }

  // Find user by ID
  async findUserById(userId) {
    try {
      const doc = await this.db.collection(this.collection).doc(userId).get();
      return User.fromFirestore(doc);
    } catch (error) {
      console.error("Error finding user by ID:", error);
      throw error;
    }
  }

  // Update user
  async updateUser(userId, updateData) {
    try {
      const updateObj = {
        ...updateData,
        updatedAt: new Date(),
      };

      await this.db.collection(this.collection).doc(userId).update(updateObj);

      // Return updated user
      return await this.findUserById(userId);
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  }

  // Update user password
  async updateUserPassword(userId, hashedPassword) {
    try {
      await this.db.collection(this.collection).doc(userId).update({
        password: hashedPassword,
        updatedAt: new Date(),
      });

      return true;
    } catch (error) {
      console.error("Error updating user password:", error);
      throw error;
    }
  }

  // Update last login
  async updateLastLogin(userId) {
    try {
      await this.db.collection(this.collection).doc(userId).update({
        lastLogin: new Date(),
        updatedAt: new Date(),
      });

      return true;
    } catch (error) {
      console.error("Error updating last login:", error);
      throw error;
    }
  }

  // Deactivate user
  async deactivateUser(userId) {
    try {
      await this.db.collection(this.collection).doc(userId).update({
        isActive: false,
        updatedAt: new Date(),
      });

      return true;
    } catch (error) {
      console.error("Error deactivating user:", error);
      throw error;
    }
  }

  // Activate user
  async activateUser(userId) {
    try {
      await this.db.collection(this.collection).doc(userId).update({
        isActive: true,
        updatedAt: new Date(),
      });

      return true;
    } catch (error) {
      console.error("Error activating user:", error);
      throw error;
    }
  }

  // Delete user (soft delete by deactivating)
  async deleteUser(userId) {
    try {
      return await this.deactivateUser(userId);
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  }

  // Get all users (with pagination)
  async getAllUsers(limit = 10, startAfter = null) {
    try {
      let query = this.db
        .collection(this.collection)
        .orderBy("createdAt", "desc")
        .limit(limit);

      if (startAfter) {
        const startAfterDoc = await this.db
          .collection(this.collection)
          .doc(startAfter)
          .get();
        query = query.startAfter(startAfterDoc);
      }

      const snapshot = await query.get();
      const users = [];

      snapshot.forEach((doc) => {
        const user = User.fromFirestore(doc);
        if (user) {
          users.push(user.getPublicData());
        }
      });

      return users;
    } catch (error) {
      console.error("Error getting all users:", error);
      throw error;
    }
  }

  // Search users by name or email
  async searchUsers(searchTerm, limit = 10) {
    try {
      const searchTermLower = searchTerm.toLowerCase();

      // Search by email
      const emailQuery = this.db
        .collection(this.collection)
        .where("email", ">=", searchTermLower)
        .where("email", "<=", searchTermLower + "\uf8ff")
        .limit(limit);

      const emailSnapshot = await emailQuery.get();
      const users = [];

      emailSnapshot.forEach((doc) => {
        const user = User.fromFirestore(doc);
        if (user) {
          users.push(user.getPublicData());
        }
      });

      return users;
    } catch (error) {
      console.error("Error searching users:", error);
      throw error;
    }
  }

  // Get user statistics
  async getUserStats() {
    try {
      const snapshot = await this.db.collection(this.collection).get();
      const stats = {
        total: 0,
        active: 0,
        inactive: 0,
        students: 0,
        instructors: 0,
        admins: 0,
      };

      snapshot.forEach((doc) => {
        const userData = doc.data();
        stats.total++;

        if (userData.isActive) {
          stats.active++;
        } else {
          stats.inactive++;
        }

        switch (userData.role) {
          case "student":
            stats.students++;
            break;
          case "instructor":
            stats.instructors++;
            break;
          case "admin":
            stats.admins++;
            break;
        }
      });

      return stats;
    } catch (error) {
      console.error("Error getting user stats:", error);
      throw error;
    }
  }
}

module.exports = new UserService();
