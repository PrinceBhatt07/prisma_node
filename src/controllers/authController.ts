import type {Request, Response} from 'express';
import { prismaClient } from '..';
import {hashSync} from 'bcrypt';

export const signup = async (req: Request, res: Response) => {
  const {email , password , name} = req.body;

  let user = await prismaClient.user.findfirst({
    where: {
      email: email
    }
  });

  if(user){
    throw Error('User already exists');
  }

  user = await prismaClient.user.create({
    data: {
      email,
      name,
      password: hashSync(password , 10)
    }
  });

  res.json({message: 'User created successfully', user});
}

