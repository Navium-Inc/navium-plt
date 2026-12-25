import { AuthController } from "../../controllers/auth.controller.js";

/*
  Login mutation shape:
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        username
        email
      }
    }
  }

  Register mutation shape:
  mutation Register($username: String!, $email: String!, $password: String!) {
    register(username: $username, email: $email, password: $password) {
      token
      user {
        id
        username
        email
      }
    }
  }
*/
export const authResolvers = {
  Mutation: {
    login: async (_: any, args: any) => {
      return AuthController.navium_plt_checkIn(
        args.email,
        args.password
      );
    },

    register: async (_: any, args: any) => {
      return AuthController.navium_plt_register(
        args.username,
        args.email,
      );
    }
  }
};