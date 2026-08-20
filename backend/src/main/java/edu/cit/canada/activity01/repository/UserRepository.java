package edu.cit.canada.activity01.repository;

import edu.cit.canada.activity01.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Make sure the Optional specifically contains <User>
    Optional<User> findByUsername(String username);
}