const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });

const User = require('../models/User');
const Member = require('../models/Member');
const Trainer = require('../models/Trainer');
const MembershipPlan = require('../models/MembershipPlan');
const Payment = require('../models/Payment');
const Attendance = require('../models/Attendance');
const Notification = require('../models/Notification');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gymmanagement');

const seed = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Member.deleteMany({});
    await Trainer.deleteMany({});
    await MembershipPlan.deleteMany({});
    await Payment.deleteMany({});
    await Attendance.deleteMany({});
    await Notification.deleteMany({});

    console.log('🗑️  Cleared existing data...');

    // Create membership plans
    const plans = await MembershipPlan.insertMany([
      { name: 'Basic', type: 'basic', price: 999, duration: 1, color: '#64748b', features: ['Access to gym floor', 'Locker room access', 'Basic equipment', '1 free session/month'] },
      { name: 'Standard', type: 'standard', price: 1999, duration: 3, color: '#6366f1', features: ['All Basic features', 'Group classes', 'Nutrition guide', 'Trainer consultation', 'Progress tracking'] },
      { name: 'Premium', type: 'premium', price: 3999, duration: 6, color: '#f59e0b', features: ['All Standard features', 'Personal trainer', 'Custom diet plan', 'Spa access', 'Guest passes (2/month)', 'Priority booking'] },
    ]);
    console.log('✅ Membership plans created');

    // Create admin
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@fitzone.com',
      password: 'admin123',
      role: 'admin',
      phone: '9876543210',
    });

    // Create trainers
    const trainerData = [
      { name: 'Rahul Sharma', email: 'rahul@fitzone.com', specialization: ['Weight Training', 'CrossFit'], experience: 5, bio: 'Certified fitness trainer with 5 years of experience in strength and conditioning.', certifications: ['ACE Certified', 'CrossFit L2'], rating: 4.8, salary: 35000 },
      { name: 'Priya Singh', email: 'priya@fitzone.com', specialization: ['Yoga', 'Pilates', 'Zumba'], experience: 4, bio: 'Passionate yoga and wellness instructor helping clients achieve mind-body balance.', certifications: ['RYT-200', 'ACE Group Fitness'], rating: 4.9, salary: 32000 },
      { name: 'Arjun Mehta', email: 'arjun@fitzone.com', specialization: ['Boxing', 'MMA', 'HIIT'], experience: 6, bio: 'Former professional boxer turned fitness coach. Specializes in combat sports and HIIT.', certifications: ['NASM-CPT', 'Boxing Coach Level 2'], rating: 4.7, salary: 38000 },
    ];

    const trainerUsers = [];
    const trainers = [];
    for (const td of trainerData) {
      const u = await User.create({ name: td.name, email: td.email, password: 'trainer123', role: 'trainer', phone: '98765' + Math.floor(Math.random() * 99999) });
      trainerUsers.push(u);
      const t = await Trainer.create({ user: u._id, specialization: td.specialization, experience: td.experience, bio: td.bio, certifications: td.certifications, rating: td.rating, salary: td.salary });
      trainers.push(t);
    }
    console.log('✅ Trainers created');

    // Create members
    const memberNames = [
      'Aditya Kumar', 'Sneha Patel', 'Vikram Nair', 'Kavya Reddy', 'Rohit Gupta',
      'Ananya Joshi', 'Kartik Sinha', 'Pooja Verma', 'Manish Tiwari', 'Riya Shah',
      'Deepak Yadav', 'Meera Iyer', 'Suresh Pandey', 'Divya Malhotra', 'Nikhil Raj',
    ];

    const memberDocs = [];
    for (let i = 0; i < memberNames.length; i++) {
      const email = `${memberNames[i].toLowerCase().replace(' ', '.')}@gmail.com`;
      const u = await User.create({ name: memberNames[i], email, password: 'member123', role: 'member', phone: '9' + Math.floor(Math.random() * 999999999) });

      const planIndex = i % 3;
      const joinDate = new Date();
      joinDate.setMonth(joinDate.getMonth() - Math.floor(Math.random() * 6));
      const renewalDate = new Date(joinDate);
      renewalDate.setMonth(renewalDate.getMonth() + plans[planIndex].duration);

      const statuses = ['active', 'active', 'active', 'expired', 'pending'];
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      const m = await Member.create({
        user: u._id,
        membershipPlan: plans[planIndex]._id,
        trainer: trainers[i % 3]._id,
        membershipStatus: status,
        joinDate,
        renewalDate,
        age: 22 + Math.floor(Math.random() * 20),
        gender: i % 2 === 0 ? 'male' : 'female',
        goal: ['Weight Loss', 'Muscle Gain', 'Fitness', 'Strength', 'Endurance'][i % 5],
        weight: 55 + Math.floor(Math.random() * 45),
        height: 155 + Math.floor(Math.random() * 35),
        workoutSchedule: [
          { day: 'Monday', exercises: ['Push-ups', 'Bench Press', 'Dumbbell Fly'], time: '07:00 AM' },
          { day: 'Wednesday', exercises: ['Squats', 'Leg Press', 'Lunges'], time: '07:00 AM' },
          { day: 'Friday', exercises: ['Pull-ups', 'Deadlift', 'Rows'], time: '07:00 AM' },
        ],
        dietPlan: {
          breakfast: 'Oats with banana and protein shake',
          lunch: 'Brown rice, grilled chicken, salad',
          dinner: 'Vegetables, paneer, whole wheat roti',
          snacks: 'Nuts, fruits, protein bar',
          calories: 2000 + Math.floor(Math.random() * 500),
        },
      });

      // Update trainer's assigned members
      await Trainer.findByIdAndUpdate(trainers[i % 3]._id, { $push: { assignedMembers: m._id } });
      memberDocs.push(m);
    }
    console.log('✅ Members created');

    // Create payments
    for (let i = 0; i < memberDocs.length; i++) {
      const plan = plans[i % 3];
      await Payment.create({
        member: memberDocs[i]._id,
        membershipPlan: plan._id,
        amount: plan.price,
        paymentMethod: ['cash', 'card', 'upi', 'online'][i % 4],
        status: 'paid',
        validFrom: new Date(),
        validTo: new Date(Date.now() + plan.duration * 30 * 24 * 60 * 60 * 1000),
      });
    }
    // Add some historical payments
    for (let month = 1; month <= 5; month++) {
      for (let j = 0; j < 8; j++) {
        const d = new Date();
        d.setMonth(d.getMonth() - month);
        await Payment.create({
          member: memberDocs[j % memberDocs.length]._id,
          membershipPlan: plans[j % 3]._id,
          amount: plans[j % 3].price,
          paymentMethod: 'card',
          status: 'paid',
          createdAt: d,
          validFrom: d,
          validTo: d,
        });
      }
    }
    console.log('✅ Payments created');

    // Create attendance for last 30 days
    for (const m of memberDocs.slice(0, 8)) {
      for (let d = 0; d < 30; d++) {
        const date = new Date();
        date.setDate(date.getDate() - d);
        if (date.getDay() !== 0) { // Skip Sundays
          const rand = Math.random();
          if (rand > 0.25) {
            await Attendance.create({
              member: m._id,
              date,
              checkIn: '07:' + String(Math.floor(Math.random() * 59)).padStart(2, '0'),
              checkOut: '09:' + String(Math.floor(Math.random() * 59)).padStart(2, '0'),
              status: rand > 0.85 ? 'late' : 'present',
              markedBy: adminUser._id,
            });
          }
        }
      }
    }
    console.log('✅ Attendance records created');

    // Create notifications
    await Notification.insertMany([
      { title: 'Welcome to FitZone!', message: 'Your membership has been activated. Start your fitness journey today!', type: 'success', isGlobal: true },
      { title: 'Membership Expiry Alert', message: '3 memberships are expiring this week. Please contact affected members.', type: 'warning', recipient: adminUser._id },
      { title: 'New Member Registered', message: 'A new member has joined FitZone. Check admin dashboard for details.', type: 'info', recipient: adminUser._id },
      { title: 'Payment Received', message: 'Monthly payment of ₹1,999 received from Rohit Gupta.', type: 'payment', recipient: adminUser._id },
      { title: 'Gym Closed on Sunday', message: 'The gym will remain closed this Sunday for maintenance.', type: 'announcement', isGlobal: true },
    ]);
    console.log('✅ Notifications created');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('Admin:   admin@fitzone.com    / admin123');
    console.log('Trainer: rahul@fitzone.com    / trainer123');
    console.log('Member:  aditya.kumar@gmail.com / member123');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
};

seed();
