# ASTROLOGY E-COMMERCE PLATFORM
## "Divine Wheel of Fortune"

### A Project Report Submitted in Partial Fulfillment of the Requirements for the Degree

---

## DECLARATION
I hereby declare that this project report entitled **"Divine Wheel of Fortune - Astrology E-Commerce Platform"** is an authentic record of my own work carried out as a requirement for the project. This project has not been submitted to any other university or institution for the award of any degree or diploma.

---

## ACKNOWLEDGEMENT
I would like to express my profound gratitude to all those who have been instrumental in the successful completion of this project. I am deeply thankful to my guide/mentor for their constant guidance, encouragement, and valuable feedback throughout the development of this project. I also extend my thanks to the faculty members and my college for providing the necessary resources and environment to learn and build this application.

---

## ABSTRACT
The **"Divine Wheel of Fortune"** is a specialized e-commerce platform designed to cater to the growing demand for spiritual and astrological products. The platform offers a wide range of products including healing crystals, bracelets, pendants, rings, pyramids, and spheres. The primary aim of this project is to provide a seamless, secure, and intuitive online shopping experience for users interested in spiritual wellness.

This project addresses the gap in the market for authentic and intention-based astrological products by offering categorized browsing (e.g., Shop by "Love," "Protection," "Wealth"). It includes essential e-commerce features such as user authentication, an intuitive product catalog, a shopping cart, secure payment gateway integration (Razorpay), and an administrative dashboard for inventory and order management.

The system is designed with a user-friendly interface to ensure accessibility for all users, regardless of their technical expertise, while maintaining robust security and performance on the backend.

---

## TABLE OF CONTENTS
1. [Chapter 1: Introduction](#chapter-1-introduction)
2. [Chapter 2: System Study and Feasibility](#chapter-2-system-study-and-feasibility)
3. [Chapter 3: System Analysis and Design](#chapter-3-system-analysis-and-design)
4. [Chapter 4: Implementation and Modules](#chapter-4-implementation-and-modules)
5. [Chapter 5: System Testing](#chapter-5-system-testing)
6. [Chapter 6: Conclusion and Future Scope](#chapter-6-conclusion-and-future-scope)
7. [References](#references)

---

## Chapter 1: Introduction

### 1.1 Background
In recent years, there has been a significant surge in awareness and adoption of spiritual wellness, astrology, and alternative healing practices. People are actively seeking products like healing crystals and astrological gemstones to improve their lifestyle, peace of mind, and overall well-being. However, finding a dedicated, trustworthy, and user-friendly platform that offers authentic products remains a challenge for many consumers. 

### 1.2 Problem Statement
Existing general e-commerce platforms do not cater specifically to the nuances of astrological and spiritual products. They lack intention-based categorization (like filtering by "Healing" or "Career Growth") and fail to provide the necessary information regarding the authenticity and spiritual significance of the items. Furthermore, local vendors often lack a digital presence, restricting their reach.

### 1.3 Proposed Solution
The "Divine Wheel of Fortune" is proposed as a comprehensive web-based solution to address these issues. It acts as a niche e-commerce platform exclusively for astrological products. The platform not only lists products but categorizes them based on user intentions and astrological significance, making the discovery process highly personalized and engaging.

### 1.4 Objectives of the Project
* To develop a user-friendly and responsive e-commerce web application.
* To provide a structured catalog with variant-level pricing and detailed product descriptions.
* To introduce intention-based product discovery for better user experience.
* To implement a secure checkout process and integrate a reliable payment gateway (Razorpay).
* To create an admin panel for easy management of products, inventory, customers, and orders.

### 1.5 Scope and Limitations
**Scope:**
* The platform allows users to browse products, create accounts, manage their cart, and securely pay online.
* The admin can add, update, or delete products and monitor the status of customer orders.
* Intended for the Indian market, primarily supporting INR transactions.

**Limitations:**
* The current system relies on third-party delivery services, so real-time GPS tracking of the physical delivery is handled externally.
* The application currently supports English as the primary language.

---

## Chapter 2: System Study and Feasibility

### 2.1 Existing System vs. Proposed System
* **Existing System:** Users either visit physical stores with limited options or buy from generic e-commerce giants where finding genuine, categorized astrological products is difficult. 
* **Proposed System:** A specialized platform that guarantees a curated list of spiritual items. It focuses heavily on the user's intent, providing a tailored shopping journey specifically for astrological needs.

### 2.2 Feasibility Study
Before developing the system, a feasibility study was conducted to ensure the project is viable and beneficial.

#### 2.2.1 Technical Feasibility
The project uses well-established and widely supported open-source web technologies (HTML, CSS, JavaScript, React for the frontend, Node.js/Express for the backend, and MongoDB for the database). The required hardware and software to develop and host the system are readily available, making it technically highly feasible.

#### 2.2.2 Operational Feasibility
The platform is designed to be highly intuitive. Customers who have used any basic online shopping website will find this platform familiar and easy to navigate. For the administrator, the dashboard provides a straightforward interface to manage the business without needing advanced technical skills.

#### 2.2.3 Economic Feasibility
The project utilizes open-source frameworks and technologies, which drastically reduces development costs. Hosting can be managed on affordable cloud platforms. The return on investment is justified by the potential to reach a wider audience online compared to a traditional physical store.

---

## Chapter 3: System Analysis and Design

### 3.1 Hardware and Software Requirements

**Hardware Requirements (Development Machine):**
* Processor: Intel Core i3 / AMD Ryzen 3 or higher
* RAM: 8 GB minimum
* Storage: 256 GB SSD or higher
* Internet Connection: Broadband

**Software Requirements:**
* Operating System: Windows 10/11, macOS, or Linux
* Frontend: HTML5, CSS3, JavaScript, React.js
* Backend: Node.js, Express.js
* Database: MongoDB
* IDE: Visual Studio Code
* Web Browser: Google Chrome, Mozilla Firefox, or Safari

### 3.2 System Architecture
The application follows a standard three-tier architecture:
1. **Presentation Layer (Frontend):** The user interface where customers interact with the platform.
2. **Application Layer (Backend):** The server that processes user requests, handles business logic, and communicates with the database and payment gateway.
3. **Data Layer (Database):** Where all the information regarding users, products, and orders is securely stored.

### 3.3 Data Flow Diagram (DFD)
The data flow of the system illustrates how information moves from the user to the system and back.

```mermaid
graph TD
    User([Customer]) -->|Searches Products, Views Categories| System[E-Commerce Platform]
    System -->|Displays Catalog & Details| User
    User -->|Adds Items to Cart, Provides Details| System
    System -->|Initiates Payment| Gateway[Razorpay Gateway]
    Gateway -->|Returns Payment Success/Failure| System
    System -->|Generates Order Invoice| User
    Admin([Administrator]) -->|Updates Catalog, Checks Orders| System
    System -->|Shows Sales & Inventory Data| Admin
```

### 3.4 Entity Relationship (ER) Diagram
The database is structured to maintain clear relationships between users, the products they buy, and their transaction records.

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    PRODUCT ||--o{ PRODUCT_VARIANT : has
    ORDER ||--|{ ORDER_ITEM : contains
    ORDER ||--o| PAYMENT : processed_via
    CATEGORY ||--o{ PRODUCT : groups

    CUSTOMER {
        string CustomerID
        string Name
        string Email
        string Phone
    }
    PRODUCT {
        string ProductID
        string Name
        string Description
        string Category
    }
    ORDER {
        string OrderID
        string Status
        float TotalAmount
        date OrderDate
    }
    PAYMENT {
        string PaymentID
        string GatewayTransactionID
        string Status
    }
```

---

## Chapter 4: Implementation and Modules

### 4.1 Technologies Used
* **Frontend:** Built with React.js to ensure a fast, single-page application experience without page reloads.
* **Backend:** Node.js environment utilizing the Express.js framework to create robust APIs.
* **Database:** MongoDB, a NoSQL database, chosen for its flexibility in handling complex product variations and categories.
* **Payment Integration:** Razorpay API for processing credit card, debit card, and UPI payments securely.

### 4.2 Core Modules

#### 4.2.1 User Module
* **Registration and Authentication:** Allows users to create an account, log in securely, and manage their profiles.
* **Product Discovery:** Users can browse products by categories (e.g., Crystals, Bracelets) or by intentions (e.g., Wealth, Protection).
* **Shopping Cart:** Users can add multiple items to their cart, update quantities, and view total pricing before checkout.
* **Order History:** Users can track their current orders and view past purchases.

#### 4.2.2 Admin Module
* **Dashboard Overview:** Provides a high-level view of total sales, active orders, and low-stock alerts.
* **Catalog Management:** Admins can add new products, upload images, set prices for different variants, and update stock levels.
* **Order Management:** Allows the admin to view new orders, update their shipping status (e.g., Processing, Shipped, Delivered), and manage cancellations.

#### 4.2.3 Payment Module
* **Checkout Processing:** securely collects the user's shipping address and initiates the payment.
* **Verification:** The backend securely verifies the payment signature from Razorpay to prevent fraud before confirming the order in the database.

---

## Chapter 5: System Testing

### 5.1 Introduction to Testing
Testing is a critical phase in the software development life cycle. It ensures that the application behaves as expected, is free of major bugs, and provides a smooth experience for the end-user.

### 5.2 Types of Testing Executed
1. **Unit Testing:** Individual components (like a button or a specific function calculating the total cart value) were tested to ensure they work perfectly in isolation.
2. **Integration Testing:** Ensuring that the frontend successfully communicates with the backend APIs and that the backend properly saves and retrieves data from the MongoDB database.
3. **System/End-to-End Testing:** The entire flow from user registration to product selection, payment completion, and order generation was tested as a complete cycle.
4. **Usability Testing:** The interface was tested by a small group of users to ensure that navigating the website is intuitive and straightforward.

### 5.3 Sample Test Cases

| Test Case ID | Feature Tested | Action Performed | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-001 | User Login | Enter valid Email & Password | User successfully logs into the dashboard | As Expected | Pass |
| TC-002 | User Login | Enter invalid Password | System displays "Invalid Credentials" error message | As Expected | Pass |
| TC-003 | Add to Cart | Click "Add to Cart" on a product | Cart counter updates; product appears in the cart page | As Expected | Pass |
| TC-004 | Checkout | Proceed to pay with empty cart | System prevents checkout and prompts user to add items | As Expected | Pass |
| TC-005 | Payment Gateway | Complete Razorpay test transaction | Order status changes to "Paid" and invoice is generated | As Expected | Pass |

---

## Chapter 6: Conclusion and Future Scope

### 6.1 Conclusion
The development of the **"Divine Wheel of Fortune"** astrology e-commerce platform has been a success. The project successfully digitizes the process of buying spiritual and astrological products, making it highly accessible and user-friendly. By combining a modern technology stack with a clear, intention-based categorization strategy, the platform provides a unique and satisfying shopping experience. It effectively manages products, handles secure payments, and simplifies business operations through the admin panel.

### 6.2 Future Scope
While the current system fulfills all primary objectives, technology and business needs constantly evolve. The following enhancements can be considered for future phases:
* **Astrologer Consultation Feature:** Integrating a module where users can book live video or chat consultations with verified astrologers or tarot readers.
* **AI-Based Recommendations:** Implementing a machine learning algorithm to recommend products based on user browsing history and birth chart (Kundli) details.
* **Mobile Application:** Developing a dedicated Android and iOS application using React Native to capture the mobile-first audience.
* **Multi-Language Support:** Adding regional languages (like Hindi, Marathi, etc.) to cater to a broader audience across India.
* **Customer Reviews and Ratings:** Allowing verified buyers to leave reviews and photos of the products to build community trust.

---

## References
1. Node.js Documentation: https://nodejs.org/docs/
2. React.js Official Guide: https://reactjs.org/docs/getting-started.html
3. MongoDB Manual: https://docs.mongodb.com/manual/
4. Razorpay API Documentation: https://razorpay.com/docs/api/
5. "Software Engineering: A Practitioner's Approach" by Roger S. Pressman.
