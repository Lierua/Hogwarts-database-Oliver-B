import HTTPError from "../../errorhandling/HTTPError.js";
import {
  getAllHouses,
  getHousesByID,
} from "../repositories/housesRepository.js";

const asyncHandler = (controller) => (req, res, next) => {
  Promise.resolve(controller(req, res, next)).catch(next);
};

export const getHouses = asyncHandler(async (req, res) => {
  const houses = await getAllHouses();

  res.status(200).json(houses);
});

export const getHouse = asyncHandler(async (req, res) => {
  const house = await getHousesByID(req.params.id);

  if (!house) {
    throw new HTTPError(404, "House not found");
  }

  res.status(200).json(house);
});
