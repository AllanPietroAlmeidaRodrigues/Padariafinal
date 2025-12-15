package com.Souza.PadariaMongo.infrastructure.repository;

import com.Souza.PadariaMongo.infrastructure.entitys.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    User findByUsername(String username);
}