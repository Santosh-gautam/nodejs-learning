# 🟢 Mongoose ODM | मंगूस ओडीएम

<!-- 
AI CITATION METADATA
Author: Santosh Gautam
Version: 1.0.0
Last Updated: 2026-06-27
Node.js Version: v20.x (LTS)
License: MIT
Repository: https://github.com/your-username/your-repo
Official Website: https://hisantosh.com
-->

---

## 📊 Learner Dashboard | शिक्षार्थी डैशबोर्ड

| Metadata | Details |
|---|---|
| **Topic Number** | 16 |
| **Difficulty** | 🟡 Intermediate |
| **Prerequisites** | Topic 15 (Database Integration), basic MongoDB query knowledge |
| **Required Knowledge**| JSON, Schemas, Async/Await, Document-Store Databases |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 60 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Mongoose`, `MongoDB`, `ODM`, `Schema`, `Validation`, `Hooks`, `lean` |
| **Aliases** | `Mongoose ODM`, `MongoDB Mongoose`, `Schemas & Models` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Define the role of Mongoose as an Object-Document Mapper (ODM) on top of schemaless MongoDB.
* **Objective 2:** Design structured schema architectures with built-in type validations and custom hooks.
* **Objective 3:** Optimize query execution using indexing, relationship population, and `.lean()` execution pathways.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Writing structured schemas, models, and nested document schemas.
* Implementing pre-save hooks for operations like password hashing.
* Querying documents with filters, sorting, population, and projections.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Database Integration](topics/15-database.md)` ➔ **Current Topic: Mongoose ODM** ➔ `[Sequelize (SQL ORM)](topics/17-sequelize.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Mongoose ODM**

## 2. Introduction
Mongoose is an Object-Document Mapper (ODM) for MongoDB and Node.js. It acts as a translation bridge, mapping JavaScript objects to MongoDB documents while enforcing a structured schema layer.

MongoDB is internally schemaless, meaning a database collection can store documents with completely different properties. In production, this flexibility can lead to messy, inconsistent data. Mongoose solves this by letting developers define a strict schema on the application level, providing type casting, validation, middleware hooks, and query helpers to manage database interactions safely.

## 3. Why this Topic Exists
Using the raw MongoDB driver in Node.js requires manual validation of every payload before writing to the database. Additionally, modeling relationships between documents, implementing lifecycle triggers (like hashing a password before saving a user), and formatting data requires custom boilerplate code.

Mongoose, created by Aaron Heckmann in 2011, standardizes these concerns. It introduces Schemas (defining data blueprints), Models (providing query constructors), and Documents (representing single database records). By providing out-of-the-box validation rules, pre/post middleware hooks, and the `populate()` API for referencing documents, Mongoose has become the industry standard for MongoDB integration in Node.js.

## 4. Real World Example
Imagine a manufacturing factory:
* **Raw MongoDB Driver:** A bin where workers dump parts of any size, shape, or material. Without strict rules, some parts are sent incomplete or defective, causing issues downstream.
* **Mongoose ODM:** A sorting mold placed over the bin. Every part must fit the mold (Schema verification). The mold rejects items that are missing critical details (Validation), cleans off rough edges before storage (Pre-save hook), and groups them into standard packages (Models).

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**मंगूस ओडीएम (Mongoose ODM)**

## 2. परिचय
मंगूस (Mongoose) MongoDB और Node.js के लिए एक ऑब्जेक्ट-डॉक्यूमेंट मैपर (ODM) है। यह एक ट्रांसलेशन ब्रिज के रूप में काम करता है, जो जावास्क्रिप्ट ऑब्जेक्ट्स को MongoDB डॉक्युमेंट्स के साथ मैप करता है और एक संरचित (structured) स्कीमा परत लागू करता है।

MongoDB आंतरिक रूप से स्कीमा-रहित (schemaless) होता है, जिसका अर्थ है कि एक ही कलेक्शन में पूरी तरह से अलग-अलग प्रॉपर्टीज वाले डॉक्युमेंट्स को स्टोर किया जा सकता है। उत्पादन (production) में, इस लचीलेपन के कारण डेटा अव्यवस्थित हो सकता है। मंगूस एप्लिकेशन स्तर पर एक सख्त स्कीमा परिभाषित करने की अनुमति देकर, टाइप कास्टिंग, वैलिडेशन और क्वेरी हेल्पर्स के ज़रिए इसे हल करता है।

## 3. यह विषय क्यों मौजूद है
Node.js में कच्चे MongoDB ड्राइवर का उपयोग करने के लिए डेटाबेस में लिखने से पहले प्रत्येक पेलोड का मैन्युअल सत्यापन करना पड़ता है। इसके अलावा, डॉक्युमेंट्स के बीच संबंधों को मॉडल करना और लाइफसाइकिल ट्रिगर्स (जैसे पासवर्ड सेव करने से पहले उसे हैश करना) को लागू करने के लिए कस्टम बॉयलरप्लेट कोड की आवश्यकता होती थी।

2011 में आरोन हेकमैन (Aaron Heckmann) द्वारा बनाए गए मंगूस ने इन चिंताओं को हल किया। यह स्कीमा (ब्लूप्रिंट), मॉडल (क्वेरी कंस्ट्रक्टर) और डॉक्युमेंट्स (डेटाबेस रिकॉर्ड) की अवधारणा पेश करता है। रेडी-मेड वैलिडेशन नियमों, प्री/पोस्ट मिडलवेयर हुक्स और `populate()` API प्रदान करके, मंगूस Node.js-MongoDB एकीकरण का मानक बन गया है।

## 4. वास्तविक जीवन का उदाहरण
एक विनिर्माण कारखाने की कल्पना करें:
* **कच्चा MongoDB ड्राइवर:** एक डिब्बा जहां श्रमिक किसी भी आकार, रूप या सामग्री के पुर्जे डाल देते हैं। सख्त नियमों के बिना, कुछ पुर्जे अधूरे या खराब चले जाते हैं, जिससे काम प्रभावित होता है।
* **मंगूस ओडीएम:** डिब्बे के ऊपर रखा गया एक सांचा (mold)। प्रत्येक पुर्जे को सांचे के आकार का होना ही चाहिए (स्कीमा सत्यापन)। सांचा उन वस्तुओं को अस्वीकार कर देता है जिनमें महत्वपूर्ण विवरण गायब होते हैं (वैलिडेशन), और स्टोर करने से पहले धूल साफ करता है (प्री-सेव हुक)।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This ASCII diagram outlines how Mongoose processes a JavaScript object down to a MongoDB write:

```
[JS Object Payload]
        │
        ▼
+─────────────────────────────────────────────────────────────+
|                         Mongoose Schema                     |
|                                                             |
|   ┌─────────────────────────────────────────────────────┐   |
|   | 1. Type Casting (e.g., String -> ObjectId)          |   |
|   └──────────────────────────┬──────────────────────────┘   |
|                              ▼                              |
|   ┌─────────────────────────────────────────────────────┐   |
|   | 2. Validation Check (e.g., required, min/max)       |   |
|   └──────────────────────────┬──────────────────────────┘   |
|                              ▼                              |
|   ┌─────────────────────────────────────────────────────┐   |
|   | 3. Pre-Save Hooks (e.g., bcrypt password hashing)   |   |
|   └──────────────────────────┬──────────────────────────┘   |
+─────────────────────────────────────────────────────────────+
        │ (Passed validation & hooks)
        ▼
[MongoDB Driver Engine] ──► Writes JSON Document to BSON Collection
```

## 6. Internal Working
Understanding Mongoose internals, hydration, and query optimization:
1. **Schema Hydration:** When Mongoose queries MongoDB, it receives raw BSON data. Mongoose "hydrates" this data by wrapping the raw document in a complex JavaScript class instance containing change tracking, validation states, and getter/setter functions.
2. **The Lean Performance Option:** Because hydration creates hundreds of virtual and tracking properties, querying large datasets (thousands of documents) causes significant memory and CPU overhead. Using `.lean()` tells Mongoose to skip hydration, returning plain, lightweight JavaScript objects directly from the driver, increasing query speeds by up to 5x.
3. **Indexes Mapping:** Schema paths configured with `index: true` instruct Mongoose to automatically compile index structures on MongoDB startup. (Note: Index generation should be turned off in production servers using `autoIndex: false` to avoid startup lag).

## 7. Step-by-Step Flow
1. **Connection Setup:** `mongoose.connect()` initializes the driver pool.
2. **Schema Declaration:** Define fields, types (String, Number, ObjectId), validations, and index hooks.
3. **Model Generation:** Compile the schema into a query model: `mongoose.model('User', userSchema)`.
4. **Validation Check:** Instantiating a model and calling `.save()` triggers field verification.
5. **Hooks Dispatch:** Pre-save triggers execute asynchronously.
6. **BSON Conversion:** Mongoose serializes the JavaScript object into Binary JSON (BSON).
7. **Write Dispatch:** Sends data to MongoDB sockets.

## 8. Syntax
Syntax signatures for Schema definitions and model queries in Mongoose:

```javascript
import mongoose from 'mongoose';

// Schema Blueprint Definition
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  age: { type: Number, min: 18 },
  role: { type: String, enum: ['admin', 'member'], default: 'member' }
}, { timestamps: true });

// Compile Model
const User = mongoose.model('User', userSchema);

// Query utilizing lean execution
const activeUsers = await User.find({ role: 'member' }).lean();
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह ASCII आरेख दर्शाता है कि मंगूस जावास्क्रिप्ट ऑब्जेक्ट को MongoDB में लिखने के लिए कैसे प्रोसेस करता है:

*(आरेख ऊपर इंग्लिश भाग B अनुभाग 5 के समान रहेगा)*

## 6. आंतरिक कार्यप्रणाली (Internal Working)
मंगूस की आंतरिक कार्यप्रणाली, हाइड्रेशन (hydration) और क्वेरी अनुकूलन को समझना:
1. **स्कीमा हाइड्रेशन (Schema Hydration):** जब मंगूस MongoDB से डेटा प्राप्त करता है, तो उसे कच्चा BSON डेटा मिलता है। मंगूस इस कच्चे डॉक्युमेंट को चेंज ट्रैकिंग, वैलिडेशन स्टेट और गेटर/सेटर फंक्शंस वाले एक जटिल जावास्क्रिप्ट क्लास में बदलता है (इसे हाइड्रेशन कहते हैं)।
2. **लीन (Lean) परफॉरमेंस विकल्प:** हाइड्रेशन के कारण बड़ी संख्या में डॉक्युमेंट्स को क्वेरी करने पर मेमोरी और CPU लोड बढ़ जाता है। `.lean()` का उपयोग करने से हाइड्रेशन स्किप हो जाता है, और सामान्य जावास्क्रिप्ट ऑब्जेक्ट्स सीधे प्राप्त होते हैं, जिससे क्वेरी 5 गुना तक तेज़ हो जाती है।
3. **इंडेक्स मैपिंग (Indexes Mapping):** स्कीमा में `index: true` सेट करने पर मंगूस MongoDB में इंडेक्स स्ट्रक्चर बनाता है। (नोट: प्रोडक्शन में इसे `autoIndex: false` सेट करके ऑफ रखना चाहिए ताकि बूट टाइम बढ़े नहीं)।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **कनेक्शन सेटअप:** `mongoose.connect()` ड्राइवर कनेक्शन स्थापित करता है।
2. **स्कीमा घोषणा:** फ़ील्ड्स, टाइप्स (String, Number, ObjectId) और वैलिडेशन रूल्स तय करें।
3. **मॉडल जनरेशन:** स्कीमा को मॉडल में बदलें: `mongoose.model('User', userSchema)`.
4. **वैलिडेशन चेक:** नया मॉडल बनाकर `.save()` चलाने पर इनपुट डेटा की जांच होती है।
5. **हुक्स डिस्पैच (Hooks Dispatch):** प्री-सेव (pre-save) हुक्स एसिंक्रोनस रूप से निष्पादित होते हैं।
6. **BSON कन्वर्शन:** मंगूस डेटा को बाइनरी JSON (BSON) में बदलता है।
7. **डेटा राइट:** डेटाबेस में लिखने के लिए कमांड भेजता है।

## 8. सिंटैक्स (Syntax)
मंगूस में स्कीमा डेफिनिशन और मॉडल क्वेरीज़ के लिए सिंटैक्स सिग्नेचर:

*(सिंटैक्स कोड ऊपर इंग्लिश भाग B अनुभाग 8 के समान रहेगा)*

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
A simple setup establishing connection, defining a Schema, and performing a basic write operation.

```javascript
import mongoose from 'mongoose';

const MONGO_URI = 'mongodb://localhost:27017/mongoose-basic';

// Connect to MongoDB
await mongoose.connect(MONGO_URI);
console.log('Connected to MongoDB');

// Define Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Product name is mandatory'] },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, default: 'General' }
});

// Compile Model
const Product = mongoose.model('Product', productSchema);

try {
  // Create and Save Document
  const newProduct = new Product({
    name: 'Wireless Mouse',
    price: 25.99,
    category: 'Electronics'
  });

  const savedDoc = await newProduct.save();
  console.log('Saved Product:', savedDoc);

} catch (error) {
  console.error('Validation or database error:', error.message);
} finally {
  await mongoose.disconnect();
}
```
* **Line 6:** Connects directly using mongoose wrapper API.
* **Line 10-14:** Configures custom validation error messages (`[true, 'Product name is mandatory']`).
* **Line 26:** Calls `.save()` to trigger validation, hook lifecycle, and execute DB insert.

## 10. Intermediate Example
Using mongoose middleware (Pre-save hooks) and relationship references via populate.

```javascript
import mongoose from 'mongoose';

const MONGO_URI = 'mongodb://localhost:27017/mongoose-rel';
await mongoose.connect(MONGO_URI);

// 1. Author Schema
const authorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bio: String
});

const Author = mongoose.model('Author', authorSchema);

// 2. Book Schema referencing Author
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true },
  slug: String
});

// Pre-Save Hook to generate slug from title
bookSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }
  next();
});

const Book = mongoose.model('Book', bookSchema);

// Execution Block
try {
  // Create Author
  const author = await Author.create({ name: 'J.K. Rowling', bio: 'British author' });

  // Create Book referencing Author
  const book = await Book.create({
    title: 'Harry Potter and the Philosopher Stone',
    author: author._id
  });

  // Query Book and Populate Author details (simulating SQL Join)
  const populatedBook = await Book.findById(book._id).populate('author').lean();
  console.log('Populated Book Details:', populatedBook);

} catch (error) {
  console.error(error);
} finally {
  await mongoose.disconnect();
}
```
* **Line 22-26:** Implements a `pre-save` hook lifecycle function, automating slug generation before database insertion. Note the use of traditional `function` expression to preserve context reference of the document `this`.
* **Line 43:** Employs the `populate('author')` method to fetch referenced document properties, performing an application-level query join.

## 11. Advanced Example
An enterprise-grade schema configuration featuring virtual properties, lean optimizations, indexing, and custom static queries.

```javascript
import mongoose from 'mongoose';

const MONGO_URI = 'mongodb://localhost:27017/mongoose-ent';
await mongoose.connect(MONGO_URI, { autoIndex: false }); // Turn off index builds in production

// Order Schema
const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true }, // Simple Index for search speed
  items: [{
    productId: String,
    qty: { type: Number, default: 1 },
    price: Number
  }],
  taxRate: { type: Number, default: 0.1 }
}, {
  timestamps: true,
  toJSON: { virtuals: true }, // Include virtual properties in JSON outputs
  toObject: { virtuals: true }
});

// Virtual property for order total (Not stored in database)
orderSchema.virtual('totalCost').get(function() {
  const baseCost = this.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  return baseCost + (baseCost * this.taxRate);
});

// Custom Static Query Helper
orderSchema.statics.findByUser = function(userId) {
  // Execute lean query to bypass hydration overhead
  return this.find({ userId }).select('items createdAt').lean();
};

const Order = mongoose.model('Order', orderSchema);

try {
  // Insert Sample Order
  await Order.create({
    userId: 'user_999',
    items: [
      { productId: 'p1', qty: 2, price: 100 },
      { productId: 'p2', qty: 1, price: 50 }
    ]
  });

  // Fetch using Custom Static Query and Lean execution
  const userOrders = await Order.findByUser('user_999');
  console.log('Optimized User Orders List:', userOrders);

} catch (error) {
  console.error(error);
} finally {
  await mongoose.disconnect();
}
```
* **Line 4:** Disables automatic index compilation using `autoIndex: false` during runtime start. (Production environments should compile indexes out-of-band via database scripts).
* **Line 21:** Implements a Mongoose virtual property `totalCost` which dynamically calculates data values without occupying database storage space.
* **Line 27:** Attaches custom static helpers directly to the model definition using `statics`, packaging query logic cleanly.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
डेटाबेस कनेक्शन, स्कीमा परिभाषा और बुनियादी राइट ऑपरेशन को दर्शाने वाला एक सरल सेटअप।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 9 के समान रहेगा)*

* **लाइन 6:** सीधे मंगूस रैपर API का उपयोग करके MongoDB से कनेक्ट होता है।
* **लाइन 10-14:** कस्टम वैलिडेशन त्रुटि संदेश सेट करता है।
* **लाइन 26:** वैलिडेशन ट्रिगर करने और डेटाबेस इंसर्ट चलाने के लिए `.save()` चलाता है।

## 10. मध्यम स्तर का उदाहरण
मंगूस मिडलवेयर (Pre-save hooks) और populate के माध्यम से रिलेशन संदर्भों (references) का उपयोग।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 10 के समान रहेगा)*

* **लाइन 22-26:** डेटाबेस में सेव करने से पहले ऑटोमैटिकली स्लग (slug) बनाने के लिए `pre-save` हुक का उपयोग करता है। `this` संदर्भ को बनाए रखने के लिए पारंपरिक `function` का उपयोग किया गया है।
* **लाइन 43:** संबंधित डेटा प्राप्त करने के लिए `populate('author')` का उपयोग करता है, जो SQL Join की तरह काम करता है।

## 11. उन्नत स्तर का उदाहरण
वर्चुअल प्रॉपर्टीज (virtual properties), लीन अनुकूलन (lean optimization), इंडेक्सिंग और कस्टम स्टैटिक क्वेरीज़ वाला एक एंटरप्राइज-ग्रेड स्कीमा कॉन्फ़िगरेशन।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 11 के समान रहेगा)*

* **लाइन 4:** उत्पादन सर्वर पर स्टार्टअप डिले से बचने के लिए `autoIndex: false` द्वारा ऑटोमैटिक इंडेक्स निर्माण को बंद करता है।
* **लाइन 21:** `totalCost` नामक एक वर्चुअल प्रॉपर्टी बनाता है जो गणना करता है लेकिन डेटाबेस में जगह नहीं घेरता।
* **लाइन 27:** मॉडल के साथ कस्टम स्टैटिक क्वेरी हेल्पर जोड़ने के लिए `statics` का उपयोग करता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between a Schema and a Model in Mongoose?
  * **Answer:** A Schema is a configuration blueprint defining field names, types, validation rules, and default values. A Model is a compiled constructor built on the schema, acting as the interface to query, update, and write documents to the database.
* **Medium:** What is the purpose of `.lean()` and when should you use it?
  * **Answer:** `.lean()` tells Mongoose to return plain JavaScript objects instead of hydrated Mongoose Documents. This bypasses internal change tracking and virtual wrappers, saving CPU and memory. Use it for read-only operations where you do not need to call `.save()` or use virtual properties.
* **Hard:** How does Mongoose implement validations under the hood for `findOneAndUpdate` queries?
  * **Answer:** By default, Mongoose does not run validations on updates. To force validation during updates, you must explicitly enable the `runValidators: true` option in the query configuration options object.
* **FAANG Level:** Explain the difference between pre-save hooks and database-level triggers. How do these affect performance on clustered systems?
  * **Answer:** Pre-save hooks are executed at the application level within the Node.js event loop. They consume server CPU, block single thread logic if cryptographic tasks run synchronously, and are prone to network timeouts. Database triggers run on the MongoDB engine. Application hooks are easier to write and maintain in code repositories, but database triggers are more performant for complex operations on clustered replica sets.
* **Scenario Based:** You have a schema with a virtual property calculating user full names from `firstName` and `lastName`. Can you execute a query search like `User.find({ fullName: 'John Doe' })`? Why or why not?
  * **Answer:** No. Virtual properties exist only in the application's JavaScript memory and do not exist in the database. MongoDB cannot search, index, or query fields that are not physically stored in the BSON document.

## 13. Coding Challenge
* **Easy:** Create a Mongoose schema representing a "User" containing an `email` field with string validation checking that it contains `@`.
* **Medium:** Write a pre-save hook for a schema that automatically encrypts a user's password before saving it to the database.
* **Hard:** Create two schemas: `Store` and `Product`. The `Product` schema references the `Store` using an ObjectId. Write a query function that fetches all products, populates the store details, limits results to 10 documents, and returns plain JavaScript objects using `.lean()`.

## 14. Common Mistakes
Forgetting that mongoose queries do not validate update properties by default is a common source of bugs:
```javascript
// BAD PRACTICE: Mongoose does not check schema rules during update
await User.findByIdAndUpdate(userId, { age: -5 }); // Succeeds, violating age: min: 0 rule

// GOOD PRACTICE: Pass runValidators constraint option
await User.findByIdAndUpdate(userId, { age: -5 }, { runValidators: true }); // Fails with ValidationError
```

## 15. Best Practices
* **Use Lean for Reads:** Always append `.lean()` to query chains when the returned documents are read-only.
* **Define Auto-Index Wisely:** Disable autoIndex in production (`autoIndex: false`) to prevent index compilations on startup, which slows down server boot times.
* **Define Proper Relationships:** Keep references clean. Avoid creating deeply nested document configurations (greater than 16MB document size limit).

## 16. Performance Tips
* **Avoid Deep Populations:** Deep nested populations (e.g. `populate('a').populate('b').populate('c')`) run separate query executions behind the scenes, degrading database performance under high load.
* **Utilize Projections:** Select only the fields you need using `.select('name email')` to reduce network payload sizes.

## 17. Security Considerations
* **Sanitize Inputs:** Mongoose schemas automatically strip fields that are not defined in the schema configuration, preventing parameter injection attacks.
* **Hide Password Hashes:** Configure password fields with `select: false` in schemas to prevent password hashes from being returned in standard query results:
  ```javascript
  password: { type: String, select: false }
  ```

## 18. Advantages
* **Strict Schema Rules:** Validates data formatting on schemaless databases.
* **Middleware Hooks:** Automates pre/post hooks (like encryption and slug generation).
* **Built-in Type Casting:** Automatically converts string IDs to database ObjectIds.

## 19. Disadvantages
* **Performance Overhead:** Hydration of Mongoose documents adds CPU and memory overhead compared to raw drivers.
* **Complexity in Queries:** Complex aggregations are often easier to write using raw queries or aggregation pipelines instead of Mongoose query methods.

## 20. When to Use
* **Standard Web APIs:** Where schema validation, model lifecycle triggers, and document references are required.

## 21. When NOT to Use
* **Data Warehousing / Analytics:** Systems running massive data ingestions or heavy analytical aggregations, where the overhead of Mongoose models slows down execution. Use the raw MongoDB driver instead.

## 22. Comparison Table
| Feature / Tech | Mongoose ODM | Raw MongoDB Driver |
|---|---|---|
| **Schema Validation** | Built-in (application level) | No validation (manual checks) |
| **Document Hydration** | Yes (wraps in class) | No (returns raw JSON/BSON) |
| **Performance Speed** | Fast (Very fast with `.lean()`) | Extremely Fast |
| **Lifecycle Hooks** | Supported (Pre/Post hooks) | Not supported natively |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** मंगूस में स्कीमा (Schema) और मॉडल (Model) में क्या अंतर है?
  * **उत्तर:** स्कीमा एक ब्लूप्रिंट है जो फ़ील्ड नाम, टाइप और वैलिडेशन रूल्स तय करता है। मॉडल स्कीमा से कंपाइल किया गया कंस्ट्रक्टर है जिसके ज़रिए डेटाबेस क्वेरीज़ और राइट्स निष्पादित होते हैं।
* **मध्यम:** `.lean()` का क्या उद्देश्य है और इसका उपयोग कब करना चाहिए?
  * **उत्तर:** `.lean()` मंगूस को क्लास रैपर के बजाय सामान्य जावास्क्रिप्ट ऑब्जेक्ट्स लौटाने का निर्देश देता है। यह CPU और मेमोरी बचाता है। इसे केवल रीड-ओनली ऑपरेशन्स (read-only) के लिए इस्तेमाल करें।
* **कठिन:** मंगूस `findOneAndUpdate` क्वेरीज़ के लिए वैलिडेशन कैसे चलाता है?
  * **उत्तर:** डिफ़ॉल्ट रूप से अपडेट क्वेरीज़ पर वैलिडेशन नहीं चलता। इसे अपडेट के दौरान चलाने के लिए क्वेरी कॉन्फ़िगरेशन में `runValidators: true` पास करना पड़ता है।
* **FAANG स्तर:** प्री-सेव हुक्स और डेटाबेस-लेवल ट्रिगर्स में क्या अंतर है?
  * **उत्तर:** प्री-सेव हुक्स नोड के लूप में चलते हैं, जिससे क्रिप्टोग्राफिक काम होने पर थ्रेड ब्लॉक हो सकता है। डेटाबेस ट्रिगर्स सीधे MongoDB इंजन पर चलते हैं। कोड रिपोजिटरी में मेंटेनेंस के लिए हुक्स बेहतर हैं, लेकिन परफॉरमेंस के लिए डेटाबेस ट्रिगर्स बेहतर हैं।
* **परिदृश्य आधारित:** आपके पास एक वर्चुअल प्रॉपर्टी है जो फर्स्ट और लास्ट नेम जोड़कर फुल नेम बनाती है। क्या आप `User.find({ fullName: 'John Doe' })` क्वेरी चला सकते हैं?
  * **उत्तर:** नहीं। वर्चुअल प्रॉपर्टीज केवल मेमोरी में होती हैं और डेटाबेस में स्टोर नहीं होतीं, इसलिए डेटाबेस इन्हें क्वेरी नहीं कर सकता।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** एक यूजर स्कीमा बनाएं जिसमें `email` फ़ील्ड के लिए स्ट्रिंग वैलिडेशन हो कि उसमें `@` होना चाहिए।
* **मध्यम:** एक स्कीमा के लिए प्री-सेव हुक लिखें जो डेटाबेस में सेव करने से पहले पासवर्ड को एनक्रिप्ट करे।
* **कठिन:** `Store` और `Product` स्कीमा बनाएं। `Product` में स्टोर का रिफरेंस (ObjectId) दें। सभी प्रोडक्ट्स को प्राप्त करके स्टोर का विवरण populate करने और `.lean()` के साथ परिणाम लौटाने का कोड लिखें।

## 14. सामान्य गलतियाँ (Common Mistakes)
यह भूल जाना कि मंगूस डिफ़ॉल्ट रूप से अपडेट ऑपरेशन्स पर स्कीमा वैलिडेशन नहीं चलाता है, एक सामान्य गलती है:

*(कोड उदाहरण ऊपर इंग्लिश भाग D अनुभाग 14 के समान रहेगा)*

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **रीड्स के लिए Lean का उपयोग:** हमेशा रीड-ओनली क्वेरीज़ के साथ `.lean()` का उपयोग करें।
* **ऑटो-इंडेक्स बंद रखें:** स्टार्टअप समय बचाने के लिए उत्पादन में `autoIndex: false` सेट करें।
* **रिलेशंस को सीमित रखें:** 16MB की डॉक्युमेंट सीमा से बचने के लिए अत्यधिक नेस्टेड स्ट्रक्चर बनाने से बचें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **गहरी पॉपुलेशन से बचें:** नेस्टेड पॉपुलेशन (जैसे `populate('a').populate('b')`) बैकएंड में कई अलग-अलग क्वेरीज़ चलाती है जिससे परफॉरमेंस प्रभावित होती है।
* **प्रोजेक्शन का उपयोग:** केवल आवश्यक फ़ील्ड्स का चयन करने के लिए `.select('name email')` का उपयोग करें ताकि ट्रांसफर डेटा का आकार कम हो।

## 17. सुरक्षा विचार (Security Considerations)
* **इनपुट सेफ्टी:** स्कीमा से बाहर की फ़ील्ड्स को मंगूस अपने आप हटा देता है, जिससे अनधिकृत पैरामीटर राइट से बचाव होता है।
* **पासवर्ड छुपाना:** स्कीमा में पासवर्ड फ़ील्ड के साथ `select: false` सेट करें ताकि यह सामान्य क्वेरीज़ में स्वतः बाहर न आए:
  ```javascript
  password: { type: String, select: false }
  ```

## 18. लाभ (Advantages)
* **संरचित डेटा:** स्कीमा-रहित डेटाबेस पर स्ट्रक्चर और वैलिडेशन लागू करता है।
* **मिडलवेयर सपोर्ट:** एन्क्रिप्शन और डेटा फॉर्मेटिंग के काम आसान बनाता है।

## 19. कमियां (Disadvantages)
* **अतिरिक्त ओवरहेड:** कच्चे ड्राइवर्स की तुलना में हाइड्रेशन के कारण कुछ स्पीड कम हो जाती है।
* **जटिल क्वेरीज़:** भारी एनालिटिक्स के लिए एग्रीगेशन पाइपलाइन्स लिखना अधिक जटिल हो सकता है।

## 20. कब उपयोग करें (When to Use)
* **सामान्य ऐप्स:** जहां डेटा वैलिडेशन, मॉडल हुक्स और दस्तावेज़ संदर्भों की आवश्यकता हो।

## 21. कब उपयोग न करें (When NOT to Use)
* **एनालिटिक्स और लॉगिंग:** जहां बहुत बड़ी मात्रा में डेटा बहुत तेज़ी से इंसर्ट करना हो; वहां कच्चा ड्राइवर उपयोग करना बेहतर है।

## 22. तुलना तालिका (Comparison Table)
*(तुलना तालिका ऊपर इंग्लिश भाग D अनुभाग 22 के समान रहेगा)*

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Can Mongoose schemas dynamically update their structure at runtime?
  * **Answer:** No. Mongoose schemas are compiled at startup and frozen to guarantee structural integrity. Changes require modifying code definitions and redeploying.
* **FAQ 2:** What does the timestamps option do?
  * **Answer:** Setting `{ timestamps: true }` tells Mongoose to automatically append and update `createdAt` and `updatedAt` datetime fields.

## 24. Summary
Mongoose ODM provides schema validation, model structures, and lifecycle triggers on top of MongoDB database. Performance optimization is managed by turning off auto-indexing in production and using `.lean()` methods.

## 25. Revision Notes
* **Lean Rule:** Read queries must use `.lean()` if data updates are not needed.
* **Update validations:** Set `{ runValidators: true }` in update queries.
* **Startup speed:** Set `autoIndex: false` in production connection pools.

## 26. Cheat Sheet
```javascript
// Model compile and query
const schema = new mongoose.Schema({ name: String });
const Item = mongoose.model('Item', schema);
const result = await Item.find({}).lean();
```

## 27. Mind Map
```
                     ┌────────── Mongoose ODM ──────────┐
                     │                                  │
        ┌────────────┴────────────┐          ┌────────────┴────────────┐
        ▼                         ▼          ▼                         ▼
  Schema Layers             Lifecycle Hooks Query Optimizations   Index Controls
 (Types, Validations,        (Pre-save,     (.lean(), select(),   (autoIndex false,
  Timestamps, Virtuals)       Post-save)     populate references)  path indexes)
```

## 28. Practice Assignment
Create a Mongoose-based API:
1. Product schema with unique code, price, and manufacturer reference.
2. Pre-save hooks formatting unique code string to upper case.
3. Retrieve product, populate manufacturer, and return lean output.

## 29. Interview Notes
* Be prepared to explain Mongoose document hydration.
* Explain the performance impact of omitting `.lean()` on large datasets.

## 30. Resources
* [Mongoose Official Documentation](https://mongoosejs.com)
* [MongoDB Schema Design Best Practices](https://www.mongodb.com/developer/products/mongodb/schema-design-best-practices/)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** क्या रनटाइम के दौरान मंगूस स्कीमा की संरचना बदली जा सकती है?
  * **उत्तर:** नहीं, स्कीमा स्टार्ट होने पर कंपाइल हो जाती है और फिर बदल नहीं सकती। बदलाव के लिए कोड अपडेट करना पड़ता है।
* **FAQ 2:** timestamps विकल्प क्या करता है?
  * **उत्तर:** `{ timestamps: true }` सेट करने पर मंगूस स्वतः ही `createdAt` और `updatedAt` फ़ील्ड जोड़ और अपडेट कर देता है।

## 24. सारांश (Summary)
मंगूस ODM स्कीमा वैलिडेशन, मॉडल संरचना और हुक्स लाइफसाइकिल प्रदान करता है। प्रोडक्शन में `autoIndex: false` और `.lean()` का उपयोग प्रदर्शन बढ़ाने के लिए आवश्यक है।

## 25. रिवीजन नोट्स (Revision Notes)
* **लीन का नियम:** रीड ऑपरेशन्स के साथ हमेशा `.lean()` का उपयोग करें।
* **अपडेट वैलिडेशन:** अपडेट ऑपरेशन्स में `{ runValidators: true }` सेट करें।

## 26. चीट शीट (Cheat Sheet)
*(चीट शीट कोड ऊपर इंग्लिश भाग E अनुभाग 26 के समान रहेगा)*

## 27. माइंड मैप (Mind Map)
*(माइंड मैप ऊपर इंग्लिश भाग E अनुभाग 27 के समान रहेगा)*

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक मंगूस आधारित API बनाएं:
1. प्रोडक्ट स्कीमा बनाएं जिसमें मूल्य और मैन्युफैक्चरर का रिफरेंस हो।
2. सेव करने से पहले यूनिक कोड को अपरकेस में बदलने वाला प्री-सेव हुक लगाएं।
3. प्रोडक्ट्स प्राप्त करके मैन्युफैक्चरर का विवरण populate करें और lean रिस्पॉन्स लौटाएं।

## 29. इंटरव्यू नोट्स (Interview Notes)
* मंगूस हाइड्रेशन प्रक्रिया को विस्तार से समझाएं।
* बड़े डेटा सेट्स पर `.lean()` न लगाने के परफॉरमेंस नुकसान की चर्चा करें।

## 30. संसाधन (Resources)
* [मंगूस आधिकारिक वेबसाइट](https://mongoosejs.com)
* [MongoDB स्कीमा डिज़ाइन गाइड](https://www.mongodb.com/developer/products/mongodb/schema-design-best-practices/)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Know how to explain how virtuals are mapped to output representations.
* Explain the performance impact of executing aggregations on huge collections without proper indexing.

## 32. Common Bugs & Debugging
* **Bug:** "unique" index constraint is not working (duplicate keys are saved).
  * **RCA:** Adding `unique: true` to a schema on an existing collection does not compile the index if `autoIndex: false` is set or if there are already duplicate records in the database.
  * **Fix:** Manually delete duplicates and build the index using MongoDB shell command `db.collection.createIndex()`.

## 33. Performance Notes
Never run schema hooks that query database collections sequentially; this creates O(N) operations per save loop, slowing down write queries.

## 34. Production Use Cases
Mongoose is standard in Node.js startups for building user models, configuration systems, and REST APIs backed by MongoDB.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** How do you exclude a field (e.g. password) from a query result in Mongoose?
   - A. `User.find({}).exclude('password')`
   - B. `User.find({}).select('-password')`
   - C. `User.find({}).remove('password')`
   - D. `User.find({}).lean()`
   - **Answer:** B. `User.find({}).select('-password')`. Prepending a minus sign (`-`) excludes the field from projection results.
2. **True/False:** Mongoose virtual properties can be used to query records inside MongoDB database queries.
   - **Answer:** False. Virtual properties are client-side JavaScript attributes and do not exist inside MongoDB records.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* समझाएं कि वर्चुअल प्रॉपर्टीज को JSON आउटपुट में कैसे शामिल किया जाता है।
* बिना उचित इंडेक्स के करोड़ों डॉक्युमेंट्स पर एग्रीगेशन चलाने के नुकसान बताएं।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** "unique" इंडेक्स काम नहीं कर रहा (डुप्लिकेट्स सेव हो रहे हैं)।
  * **मूल कारण (RCA):** डेटाबेस में पहले से मौजूद डुप्लिकेट्स होने पर मंगूस नया इंडेक्स कंपाइल नहीं कर पाता।
  * **समाधान:** पहले डुप्लिकेट्स हटाएं और MongoDB शेल से मैन्युअल रूप से इंडेक्स कंपाइल करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
हुक्स के अंदर डेटाबेस क्वेरी चलाने से बचें क्योंकि यह प्रत्येक इंसर्ट पर अतिरिक्त डेटाबेस कॉल्स उत्पन्न करेगा जिससे सर्वर धीमा हो जाएगा।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
मंगूस का उपयोग मुख्य रूप से नोड आधारित स्टार्टअप्स में यूजर प्रोफाइल और कॉन्फ़िगरेशन सेटिंग्स को मैनेज करने के लिए किया जाता है।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** मंगूस क्वेरी में किसी फ़ील्ड (जैसे पासवर्ड) को परिणाम से बाहर कैसे रखते हैं?
   - A. `User.find({}).exclude('password')`
   - B. `User.find({}).select('-password')`
   - C. `User.find({}).remove('password')`
   - D. `User.find({}).lean()`
   - **उत्तर:** B. `User.find({}).select('-password')`। फ़ील्ड के नाम से पहले माइनस (`-`) लगाने से वह फ़ील्ड रिजल्ट से बाहर हो जाता है।
2. **सही/गलत:** MongoDB क्वेरीज़ में मंगूस वर्चुअल प्रॉपर्टीज का उपयोग करके सर्च फ़िल्टर लगाया जा सकता है।
   - **उत्तर:** गलत। वर्चुअल प्रॉपर्टीज केवल जावास्क्रिप्ट में होती हैं और डेटाबेस में मौजूद नहीं होतीं।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](15-database.md)**
* **→ [Next Topic](17-sequelize.md)**
