package com.roadmap.generator.repository;

import com.roadmap.generator.entity.Roadmap;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RoadmapRepository extends JpaRepository<Roadmap, Long> {

    List<Roadmap> findByProjectIdOrderByWeekNumberAsc(Long projectId);

    void deleteByProjectId(Long projectId);

    long countByStatus(String status);
}
