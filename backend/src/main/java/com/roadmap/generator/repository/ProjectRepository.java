package com.roadmap.generator.repository;

import com.roadmap.generator.entity.Project;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    boolean existsByProjectName(String projectName);

    boolean existsByProjectNameAndIdNot(String projectName, Long id);

    @Query("SELECT p FROM Project p WHERE " +
           "(:name IS NULL OR :name = '' OR LOWER(p.projectName) LIKE LOWER(CONCAT('%', :name, '%'))) AND " +
           "(:domain IS NULL OR :domain = '' OR LOWER(p.domain) LIKE LOWER(CONCAT('%', :domain, '%')))")
    Page<Project> searchProjects(@Param("name") String name, @Param("domain") String domain, Pageable pageable);

    @Query("SELECT COUNT(p) FROM Project p WHERE p.roadmaps IS NOT EMPTY AND " +
           "NOT EXISTS (SELECT r FROM Roadmap r WHERE r.project = p AND r.status <> 'Completed')")
    long countCompletedRoadmaps();

    @Query("SELECT COUNT(p) FROM Project p WHERE p.roadmaps IS NOT EMPTY")
    long countProjectsWithRoadmaps();
}
