// const jsonwebtoken = require("jsonwebtoken");
const { uploadToCloudinary } = require("../../config/cloudinary");
const db = require("../../config/database");
const {
  normalizeRecipeIngredientData,
  validateRecipeIngredient,
  normalize_unit,
} = require("../../utils/recipesUtils");
const { getRecipeDetailsById } = require("./utils/readRecipeDetailsById");

exports.search_ingredients = async (req, res) => {
  try {
    const user = req.user; // as we are doing authenticateToken with this api, user is attached with req in previous step
    // console.log("user in search_ing is in createRecipe Contriller:", user);
    const q = (req.params.q || "").trim().toLowerCase();
    const i = `%${q}%`;
    const id = Number(user.id);
    const countryId = Number(user.country_id);
    const pil_id = user.pil_id;
    // console.log(" id is :", id, " and search word is :", q);
    // console.log("q is a type of ", typeof q, " and id is type of ", typeof id);

    if (!q) {
      return res.status(404).json({
        success: true,
        message: "Ingredient name is empty",
        rows: [],
      });
    }

    const [rows] = await db.query(
      ` SELECT ui.user_ingredient_id as id, ui.name, '' as form, 
        CASE 
          WHEN cntry.country_id = cntry2.country_id THEN 
            ui.display_price 
          WHEN cntry.country_id != cntry2.country_id AND cntry.country_id = ? THEN
            ui.display_price * crncy2.gbp_conversion_rate
          WHEN cntry.country_id != cntry2.country_id AND cntry.country_id != ? THEN
            ui.display_price/crncy.gbp_conversion_rate  * crncy2.gbp_conversion_rate
        END AS display_price, 
        ui.display_unit, 
        ui.display_quantity, 
        'user' as ingredient_source,
        NULL as ing_trans_id,
        NULL as english_name,
        NULL as eng_name_form
        FROM user_ingredients ui
            JOIN countries cntry ON cntry.country_id =  ui.country_id AND cntry.is_active = 1
            JOIN currencies crncy ON crncy.currency_id = cntry.currency_id AND crncy.is_active = 1
            JOIN countries cntry2 ON cntry2.country_id =  ? AND cntry2.is_active = 1
            JOIN currencies crncy2 ON crncy2.currency_id = cntry2.currency_id AND crncy2.is_active = 1
        WHERE ui.submitted_by = ? AND LOWER(ui.name) LIKE ? AND  ui.is_active = 1
        UNION ALL
        SELECT i.ingredient_id, i.name, i.form,
          COALESCE(up.display_price , ip.display_price , i.display_price * crncy.gbp_conversion_rate ) as price, 
          COALESCE(up.display_unit , ip.display_unit , i.display_unit) as display_unit, 
          COALESCE(up.display_quantity , ip.display_quantity , i.display_quantity) as display_quantity, 
          'main' as ingredient_source,
          NULL as ing_trans_id,
          NULL as english_name,
          NULL as eng_name_form
        FROM ingredients i 
          LEFT JOIN ingredient_prices ip ON ip.ingredient_id = i.ingredient_id AND ip.country_id = ? AND ip.is_active = 1
          LEFT JOIN user_prices up ON i.ingredient_id = up.ingredient_id AND up.user_id = ? AND up.country_id = 76 AND up.is_active = 1
          LEFT JOIN countries cntry ON cntry.country_id = ? AND cntry.is_active = 1
          LEFT JOIN currencies crncy ON crncy.currency_id = cntry.currency_id  AND crncy.is_active = 1
        WHERE LOWER(i.name) LIKE ?
          AND (i.approval_status = 'approved')
          AND i.is_active = 1
        UNION ALL
        SELECT it.ingredient_id as id, it.roman_text as name, '' as form,
          COALESCE(up.display_price , ip.display_price , i.display_price * crncy.gbp_conversion_rate ) as price, 
          COALESCE(up.display_unit , ip.display_unit , i.display_unit) as display_unit, 
          COALESCE(up.display_quantity , ip.display_quantity , i.display_quantity) as display_quantity,
          'main' as ingredient_source, 
          ingredient_translation_id as ing_trans_id,
          i.name as english_name,
          i.form as eng_name_form
        FROM ingredient_translations it
          JOIN ingredients i ON i.ingredient_id = it.ingredient_id AND i.is_active = 1
          LEFT JOIN ingredient_prices ip ON ip.ingredient_id = i.ingredient_id AND ip.country_id = ? AND ip.is_active = 1
          LEFT JOIN user_prices up ON i.ingredient_id = up.ingredient_id AND up.user_id = ? AND up.country_id = 76 AND up.is_active = 1
          LEFT JOIN countries cntry ON cntry.country_id = ? AND cntry.is_active = 1
          LEFT JOIN currencies crncy ON crncy.currency_id = cntry.currency_id  AND crncy.is_active = 1
        WHERE it.roman_text like ? AND it.language_id = ? AND it.same_as_english_name = 0
        ORDER BY name
        LIMIT 40`,
      [
        countryId,
        countryId,
        countryId,
        id,
        i,
        countryId,
        id,
        countryId,
        i,
        countryId,
        id,
        countryId,
        i,
        pil_id,
      ],
    );
    if (rows.length > 0) {
      for (const row of rows) {
        row.display_quantity = Number(row.display_quantity);
        row.display_price = Number(row.display_price);
      }
    }
    // FINAL response
    res.json({
      success: true,
      message: `ingredients found for - ${q}`,
      rows,
    });
  } catch (error) {
    console.error("Error in createRecipeController - search_ingredients is : ", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.get_ingredient_units = async (req, res) => {
  try {
    // get the params values
    const ing_id = Number(req.params.ing_id);
    const source = (req.params.source || "").trim().toLowerCase();

    // check params are correct and ready to be used
    if (!ing_id || !source) {
      return res.json({
        success: false,
        message: "ing id or source not submitted properly",
        rows: [],
      });
    }

    //  get data from db
    const [rows] = await db.query(
      `
        SELECT unit_id, unit_name, conversion_factor
        FROM units 
        WHERE ingredient_id = ? AND ingredient_source = ? AND is_active = 1
        `,
      [ing_id, source],
    );

    // response the data back
    res.json({
      success: true,
      message: `units found for ing_id ${ing_id} and source as ${source}`,
      rows,
    });
  } catch (error) {
    console.error("Error in recipeController - get_ingredient_units is : ", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// create new recipe
exports.create_recipe = async (req, res) => {
  const user = req.user; // as we are doing authenticateToken with this api, user is attached with req in previous step
  // console.log("user in create recipe is:", user);

  // if DEMO account then return immediately
  // const user = req.user;
  if (user.role === "demo") {
    return res.status(403).json({
      success: false,
      message: "Demo account. New recipe cant be saved!!!",
      role: "demo",
    });
  }

  const country_id = user.country_id; // required to be saved in user_price or user_ingredient tables for any updates of ing values

  // check if data is available
  if (!req.body) {
    return res.status(500).json({
      success: false,
      message: "Data not sent with the body.",
    });
  }

  // // testing
  // return res.json({
  //   success: true,
  //   message: "data resent to front end",
  //   data: req.body,
  // });

  try {
    const data = normalizeRecipeIngredientData(req.body);
    const error = validateRecipeIngredient(data);

    // return res.json({ success: true, message: `reached here till now`, data, error });
    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const name = data.name;
    const portion_size = data.portion_size;
    const privacy = data.privacy;
    const description = data.description;
    const imageURL = typeof data.imageURL === "string" ? data.imageURL.trim() || null : null;
    const components = data.components;
    const steps = data.steps;

    // ------------------validation of every field of data done, now cross check db -------------------------------

    // Validate user_id exists
    const [userRows] = await db.query(`SELECT 1 FROM users WHERE user_id = ? AND is_active = 1`, [
      user.id,
    ]);
    if (userRows.length === 0) {
      return res.status(400).json({
        success: false,
        message: `User not found`,
      });
    }

    //--------------------- Check for existing recipe with same name and portion_size ------------------------------
    const [recipeRows] = await db.query(
      `SELECT 1 FROM recipes 
        WHERE name = ? AND portion_size = ? AND user_id = ? AND is_active = TRUE
        `,
      [name, portion_size, user.id],
    );
    if (recipeRows.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Recipe with same name and portion size already exists`,
      });
    }

    // ---------------- Validate ingredients(base unit and base price coming from body is correct) -----------------
    for (const component of components) {
      const ingredients = component.ingredients || [];

      for (const ing of ingredients) {
        // Validate unit refers to ingredient
        const [unitRows] = await db.query(
          `SELECT 1 FROM units WHERE unit_id = ? AND ingredient_id = ? AND ingredient_source = ?`,
          [ing.unit, ing.ingredient_id, ing.ingredient_source],
        );
        if (unitRows.length === 0) {
          return res.status(400).json({
            error: `Unit ID ${ing.unit} not valid for ingredient ID ${ing.ingredient_id}`,
          });
        }

        // If base_unit exists - validate compatibility
        if (ing.display_unit) {
          let ingRows;
          if (ing.ingredient_source === "main") {
            [ingRows] = await db.query(
              `SELECT base_unit FROM ingredients
              WHERE ingredient_id = ? AND is_active = 1
              `,
              [ing.ingredient_id],
            );
          } else if (ing.ingredient_source === "user") {
            [ingRows] = await db.query(
              `SELECT base_unit FROM user_ingredients
              WHERE user_ingredient_id = ? AND is_active = 1
              `,
              [ing.ingredient_id],
            );
          }

          if (ingRows.length === 0) {
            return res.status(404).json({
              error: `Ingredient details for id ${ing.ingredient_id} not found in db`,
            });
          }

          const ingData = ingRows[0];

          const groups = {
            kg: ["kg", "g", "oz", "lbs"],
            g: ["kg", "g", "oz", "lbs"],
            oz: ["kg", "g", "oz", "lbs"],
            lbs: ["kg", "g", "oz", "lbs"],
            l: ["l", "ml", "fl.oz", "pint"],
            ml: ["l", "ml", "fl.oz", "pint"],
            "fl.oz": ["l", "ml", "fl.oz", "pint"],
            pint: ["l", "ml", "fl.oz", "pint"],
            pc: ["pc"],
            bunch: ["bunch"],
          };

          if (!groups[ingData.base_unit]?.includes(ing.display_unit)) {
            return res.status(400).json({
              error: `base unit of ingredient ${ing.ingredient_id} not matched with stored data`,
            });
          }
        }

        // If ingredient translation id given then cross check it exist and related to thee submitted ingredient id
        if (ing.ing_trans_id > 0) {
          const [ingTransRow] = await db.query(
            `SELECT 1 
            FROM ingredient_translations 
            WHERE ingredient_id = ? AND ingredient_translation_id = ? AND language_id = ? AND is_active = 1`,
            [ing.ingredient_id, ing.ing_trans_id, user.pil_id],
          );
          if (ingTransRow.length === 0) {
            return res.status(400).json({
              error: `ing trans id ${ing.ing_trans_id} not valid for ingredient ID ${ing.ingredient_id}`,
            });
          }
        }
      }
    }

    // validate steps for recipe_procedures if any wrt database

    // ---------------- Data checked and ready to be inserted. About to actually insert data in db ---------------------------

    // return res.json({
    //   success: true,
    //   message: "reached here without issue, db cross checked and about to insert ",
    //   data: data,
    // });

    // create a connection for easy rollback if any insert break
    const conn = await db.getConnection();
    let recipeId;

    try {
      await conn.beginTransaction();

      // Insert into recipes
      const [recipeResult] = await conn.query(
        `INSERT INTO recipes (name, portion_size, user_id, privacy, description, image_url, is_active, created_at)
        VALUES (?, ?, ?, ?, ?, ?, TRUE, CURRENT_TIMESTAMP)
        `,
        [name, portion_size, user.id, privacy, description, imageURL],
      );
      recipeId = recipeResult.insertId;
      // console.log("recipeId is:", recipeId);

      // Insert data in recipe components and get the recipe_component_id
      for (const component of components) {
        const [rcResult] = await conn.query(
          `INSERT INTO recipe_components (recipe_id, component_text, display_order)
                VALUES (?,?,?)`,
          [recipeId, component.component_text, component.component_display_order],
        );

        const component_id = rcResult.insertId;

        // Insert into recipe_ingredients
        for (const ingredient of component.ingredients) {
          const [riResult] = await conn.query(
            `INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ing_trans_id, ingredient_style, ingredient_source, quantity, unit_id, is_active, display_order, component_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?,?)`,
            [
              recipeId,
              ingredient.ingredient_id,
              ingredient.ing_trans_id,
              ingredient.ingredient_style,
              ingredient.ingredient_source,
              ingredient.quantity,
              ingredient.unit,
              ingredient.ingredient_display_order,
              component_id,
            ],
          );

          // Update user_prices if display_unit/display_price/display_quantity is provided
          if (ingredient.display_quantity) {
            const [calPrice, calQuantity, calUnit] = normalize_unit(
              ingredient.display_price,
              ingredient.display_quantity,
              ingredient.display_unit,
            );

            // if (ingredient.ingredient_source === "main") {
            await conn.query("CALL update_insert_user_price(?,?,?,?,?,?,?,?,?,?,?)", [
              user.id,
              ingredient.ingredient_id,
              ingredient.ingredient_source,
              country_id,
              calPrice,
              calQuantity,
              calUnit,
              ingredient.location,
              ingredient.display_price,
              ingredient.display_quantity,
              ingredient.display_unit,
            ]);
            // } else if (ingredient.ingredient_source === "user") {
            // }
          }
        }
      }

      // Insert data in steps
      for (const step of steps) {
        const step_time = step?.step_time || "00:00";
        const formattedTime = `${step_time}:00`;
        // console.log("inserting in recipe_procedure");
        const [rpResult] = await conn.query(
          `INSERT INTO recipe_procedures (recipe_id, step_order, step_text, estimated_time)
            VALUES(?, ?, ?, ?)`,
          [recipeId, step.step_order, step.step_text, formattedTime],
        );
      }

      // Commit if everything succeeds
      await conn.commit();
    } catch (err) {
      // Rollback EVERYTHING if anything fails
      await conn.rollback();
      console.error("Error in recipeController-create_recipe while inserting recipe:", err);

      return res.status(500).json({
        success: false,
        message: "Error while inserting recipe in database",
      });
    } finally {
      conn.release();
    }

    //-----------  new recipe details data that we saved recently to be sent with res
    // console.log("recipeId :", recipeId, " and user id :", user.id);
    const { success, message, data: newRecipeData } = await getRecipeDetailsById(recipeId, user.id);
    // console.log("new recipe data to be sent with res:", newRecipeData);
    // ----- response the data back
    res.json({
      success: true,
      message: `${name} : Recipe created successfully!!!!!`,
      data: newRecipeData,
    });
  } catch (error) {
    console.error("Error in createRecipeController - create_recipe");
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Add image during create recipe
exports.add_recipe_image = async (req, res) => {
  // if DEMO account then return immediately
  const user = req.user;
  if (user.role === "demo") {
    return res.status(403).json({
      success: false,
      message: "Demo account. No images are saved!!!",
      role: "demo",
    });
  }

  // check if file is received here in controller
  if (!req.file) {
    res.status(400).json({
      success: false,
      message: "No image was uploaded",
    });
  }

  try {
    const cloudinaryResult = await uploadToCloudinary(req.file.buffer);

    const user = req.user; // as we are doing authenticateToken with this api, user is attached with req in previous step
    const image_url = cloudinaryResult.secure_url;
    const storage_key = cloudinaryResult.public_id;

    res.json({
      success: true,
      message: "Image for new recipe uploaded successfully",
      imageURL: image_url,
      storageKey: storage_key,
    });
  } catch (err) {
    console.log("error while updating recipe image in db", err.response);
    res.status(500).json({
      success: false,
      message: "Something went wrong while updating image.",
    });
  }
};
