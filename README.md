# 🎥 Content Creators App  

This project is my **Pre-Work Project** submission for the **CodePath Development Course**.  
The app showcases some of my favorite content creators and allows users to perform full **CRUD (Create, Read, Update, Delete)** operations.  

Built with **React**, this project demonstrates skills in component structure, routing, API integration, and async/await calls.  

---

## 🚀 Features  

✅ Display at least **five content creators** on the homepage  
✅ Each creator includes:  
- Name  
- URL (link to their channel/page)  
- Short description  
- Optional image  

✅ Click a creator to visit their **details page** with a unique URL  
✅ **Add new creators** by entering name, URL, and description  
✅ **Edit existing creators** to update their info  
✅ **Delete creators** from the list  
✅ API calls handled with **async/await** using Fetch or Axios  

---

## 🛠️ Tech Stack  

- **Frontend Framework:** React  
- **Styling:** PicoCSS (optional) / Custom CSS  
- **API:** Local JSON / Mock API / In-memory store  
- **Routing:** React Router  

---

## 📂 Project Structure  

```bash
src/
├── components/
│   ├── CreatorCard.jsx       # Card view for each creator
├── pages/
│   ├── HomePage.jsx          # Homepage with creators list
│   ├── CreatorDetails.jsx    # Details page for each creator
│   ├── AddCreator.jsx        # Add/Update page for each creator
│   ├── ViewCreator.jsx       # View page for each creator
│   └── NotFound.jsx          # Fallback for invalid routes
├── App.jsx                   # Main app with routes
├── api.js                    # API methods (fetch/axios)
└── index.js                  # Entry point
