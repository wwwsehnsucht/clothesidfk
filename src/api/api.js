const API_BASE_URL = "http://localhost:3001/api";

const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

const getSessionId = () => {
  let sessionId = localStorage.getItem("sessionId");
  if (!sessionId) {
    sessionId =
      "session_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
    localStorage.setItem("sessionId", sessionId);
  }
  return sessionId;
};

export const api = {
  async login(username, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });
    return response.json();
  },

  async verifyToken() {
    const token = getAuthToken();
    if (!token) return { valid: false };

    const response = await fetch(`${API_BASE_URL}/auth/verify`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.json();
  },

  async getItems() {
    const response = await fetch(`${API_BASE_URL}/items`);
    return response.json();
  },

  async getItem(id) {
    const response = await fetch(`${API_BASE_URL}/items/${id}`);
    return response.json();
  },

  async updateItem(id, itemData, imageFile = null) {
    try {
      const token = getAuthToken();
      const formData = new FormData();

      formData.append("name", itemData.name);
      formData.append("description", itemData.description);
      formData.append("price", itemData.price);

      if (imageFile) {
        formData.append("image", imageFile);
        console.log("Image file added to form data:", imageFile.name);
      }

      const response = await fetch(`${API_BASE_URL}/items/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || `HTTP error! status: ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error("Error updating item:", error);
      throw error;
    }
  },

  async getCartItems() {
    const sessionId = getSessionId();
    const response = await fetch(`${API_BASE_URL}/cart`, {
      headers: {
        "X-Session-ID": sessionId,
      },
    });
    return response.json();
  },

  async addToCart(itemId) {
    const sessionId = getSessionId();
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Session-ID": sessionId,
      },
      body: JSON.stringify({ itemId }),
    });
    return response.json();
  },

  async removeFromCart(itemId) {
    const sessionId = getSessionId();
    const response = await fetch(`${API_BASE_URL}/cart/remove/${itemId}`, {
      method: "DELETE",
      headers: {
        "X-Session-ID": sessionId,
      },
    });
    return response.json();
  },

  async updateCartItemQuantity(itemId, quantity) {
    const sessionId = getSessionId();
    const response = await fetch(`${API_BASE_URL}/cart/update/${itemId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Session-ID": sessionId,
      },
      body: JSON.stringify({ quantity }),
    });
    return response.json();
  },

  async clearCart() {
    const sessionId = getSessionId();
    const response = await fetch(`${API_BASE_URL}/cart/clear`, {
      method: "DELETE",
      headers: {
        "X-Session-ID": sessionId,
      },
    });
    return response.json();
  },
};
