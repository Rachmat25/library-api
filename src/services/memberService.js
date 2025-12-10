const Member = require('../models/member');

class MemberService {
  static async createMember(data) {
    const { name, email, phone, address } = data;

    if (!name || !email || !phone || !address) {
      throw new Error('All fields are required');
    }

    // Validasi email unik
    const existing = await Member.findOne({ where: { email } });
    if (existing) {
      throw new Error('Email already registered');
    }

    return await Member.create({ name, email, phone, address });
  }
}

module.exports = MemberService;
