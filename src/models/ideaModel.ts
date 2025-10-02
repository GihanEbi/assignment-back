import { pool } from "../config/db";

// function to create a new idea
export const createIdea = async (idea: string) => {
  // check if idea is not empty
  if (!idea) {
    return Promise.reject(new Error("Idea is required to create an idea"));
  }

  try {
    const query = `
      INSERT INTO idea (idea)
      VALUES ($1)
      RETURNING id
    `;
    const values = [idea];
    const result = await pool.query(query, values);
    return { id: result.rows[0].id, idea };
  } catch (error) {
    console.error("Error creating idea:", error);
    return Promise.reject(new Error("Error creating idea"));
  }
};

// function to get all ideas
export const getAllIdeas = async () => {
  try {
    const result = await pool.query("SELECT * FROM idea ORDER BY id DESC");
    return result.rows;
  } catch (error) {
    console.error("Error fetching ideas:", error);
    throw error;
  }
};

// function to get the update the votes of an idea
export const updateIdeaVotes = async (id: number) => {
    // check if id is provided
    if (!id) {
        return Promise.reject(new Error("Idea ID is required to update votes"));
    }

    // check if the idea exists
    const ideaCheck = await pool.query("SELECT * FROM idea WHERE id = $1", [id]);
    if (ideaCheck.rowCount === 0) {
        return Promise.reject(new Error("Idea not found"));
    }

    // update idea vote by 1
  try {
    await pool.query("BEGIN");
    const query = `
      UPDATE idea
      SET votes = votes + 1
      WHERE id = $1
    `;
    const values = [id];
    await pool.query(query, values);
    await pool.query("COMMIT");
    return { message: "Idea votes updated successfully" };
  } catch (error) {
    await pool.query("ROLLBACK");
    console.error("Error updating idea votes:", error);
    throw error;
  }
};
