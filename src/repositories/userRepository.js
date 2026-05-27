const prisma = require("../config/prisma");

class UserRepository {
  async create(data) {
    return prisma.users.create({
      data
    });
  }

  async findByEmail(email) {
    return prisma.users.findUnique({
      where: { email }
    });
  }

  async findById(id) {
    return prisma.users.findUnique({
      where: { id }
    });
  }

  async findAll() {
    return prisma.users.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        created_at: true
      },
      orderBy: {
        id: "asc"
      }
    });
  }

  async update(id, data) {
    return prisma.users.update({
      where: { id },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        created_at: true
      }
    });
  }

  async delete(id) {
    return prisma.users.delete({
      where: { id }
    });
  }
}

module.exports = new UserRepository();