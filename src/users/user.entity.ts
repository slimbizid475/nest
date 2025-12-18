import {
  Entity,
  ObjectIdColumn,
  Column,
  BeforeInsert,
  AfterInsert,
  AfterUpdate,
  BeforeRemove,
} from 'typeorm';
import { ObjectId } from 'mongodb';
@Entity()
export class User {
  @ObjectIdColumn()
  _id: ObjectId;
  @Column()
  email: string;
  @Column()
  password: string;
  @Column({ default: false })
  active?: boolean;
  @BeforeInsert()
  logBeforeInsert() {
    console.log('before insert add user');
  }
  @AfterInsert()
  logAfterInsert() {
    console.log('user id: + ' + this._id + ' added');
  }
  @AfterUpdate()
  logAfterUpdate() {
    console.log('user + ' + this._id + ' after update');
  }
  @BeforeRemove()
  logBeforeRemove() {
    console.log('user ' + this._id + ' removed.');
  }
}
