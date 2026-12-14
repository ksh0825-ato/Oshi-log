package com.example.demo

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.Table
import java.time.Instant

@Entity
@Table(name = "oshi")
class OshiEntity(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,

    @Column(nullable = false, length = 100)
    var name: String,

    @Column(nullable = false, length = 30)
    var type: String,

    @Column(name = "group_name", columnDefinition = "text")
    var groupName: String? = null,

    @Column(name = "official_url", columnDefinition = "text")
    var officialUrl: String? = null,

    @Column(columnDefinition = "text")
    var memo: String? = null,

    @Column(name = "created_at", nullable = false)
    var createdAt: Instant = Instant.now(),
)

@Entity
@Table(name = "oshi_event")
class OshiEventEntity(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,

    @Column(name = "oshi_id", nullable = false)
    var oshiId: Long,

    @Column(nullable = false, length = 100)
    var title: String,

    @Column(name = "event_type", nullable = false, length = 30)
    var eventType: String,

    @Column(nullable = false, length = 30)
    var status: String = "PLANNED",

    @Column(name = "start_at", nullable = false)
    var startAt: Instant,

    @Column(name = "end_at")
    var endAt: Instant? = null,

    @Column(name = "content_url", columnDefinition = "text")
    var contentUrl: String? = null,
)