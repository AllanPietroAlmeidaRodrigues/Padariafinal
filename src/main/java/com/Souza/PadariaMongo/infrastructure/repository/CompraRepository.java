package com.Souza.PadariaMongo.infrastructure.repository;

import com.Souza.PadariaMongo.infrastructure.entitys.Compra;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CompraRepository extends MongoRepository<Compra, String> {
}