package com.learnpath.repository;

import com.learnpath.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    java.util.List<User> findByRole(com.learnpath.entity.enums.Role role);
}
