import axios from "axios";
import { useEffect, useState, type FC } from "react";
import type { Student } from "./types/types"; // импорт интерфейса

const App: FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true)

  async function getApi(): Promise<void> {
    try {
      const res = await axios.get<Student[]>(
        "https://687581c75c453888.mokky.dev/students"
      );
      setStudents(res.data);
    } catch (error) {
      console.error("Ошибка при получении данных:", error);
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getApi();
  }, []);
  if(loading){ return <p>loading</p> }
  return (
    <div>
      <h1>Список студентов</h1>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <strong>{student.name}</strong> — {student.age} лет
            {student.grade && <span> ({student.grade})</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;