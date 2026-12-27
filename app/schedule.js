'use client';
import { useState } from 'react';

const events = [
  ['15', 'Mon', 'Next.js workshop', 'Tech', '10:00 AM', 'Lab 02'],
  ['16', 'Tue', 'CV writing clinic', 'Careers', '11:30 AM', 'Room 105'],
  ['17', 'Wed', 'Campus photography talk', 'Arts', '02:00 PM', 'Room 201'],
  ['18', 'Thu', 'Coding challenge', 'Tech', '09:30 AM', 'Lab 01'],
  ['19', 'Fri', 'Alumni career panel', 'Careers', '10:30 AM', 'Room 302']
];

export default function Schedule({ showRooms }) {
  const [filter, setFilter] = useState('All');
  const selected = events.filter(item => filter === 'All' || item[3] === filter);
  return <>
    <div className="tools">
      <h2>Event schedule</h2>
      <div role="group" aria-label="Filter by category">
        {['All','Tech','Careers','Arts'].map(name =>
          <button key={name} aria-pressed={name === filter} onClick={() => setFilter(name)}>{name}</button>)}
      </div>
    </div>
    <div aria-live="polite">
      {selected.map(([date,day,title,category,time,room]) =>
        <article key={date}>
          <div className="date">{date}<small>{day}</small></div>
          <h3>{title}</h3>
          <b className={category}>{category}</b>
          <span className="time">{time}</span>
          {showRooms && <strong className="room">{room}</strong>}
        </article>)}
    </div>
  </>;
}
