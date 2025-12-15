package com.Souza.PadariaMongo.infrastructure.repository;

import com.Souza.PadariaMongo.infrastructure.entitys.Counter;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CounterRepository extends MongoRepository<Counter, String> {
}

