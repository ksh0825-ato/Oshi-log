package com.example.demo

import org.springframework.data.jpa.repository.JpaRepository

interface OshiJpaRepository : JpaRepository<OshiEntity, Long>

interface OshiEventJpaRepository : JpaRepository<OshiEventEntity, Long>