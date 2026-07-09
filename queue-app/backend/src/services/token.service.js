const mongoose = require("mongoose");
const Token = require("../models/Token");

// Adds a new token to the end of a queue's WAITING list
async function addToken(queueId, label) {
  const lastToken = await Token.findOne({ queue: queueId, status: "WAITING" })
    .sort({ position: -1 }) // highest position = last in line
    .lean();

  const nextPosition = lastToken ? lastToken.position + 1 : 1;

  return Token.create({ queue: queueId, label, position: nextPosition });
}

// Moves a token up or down by swapping its position with its neighbor.
// Wrapped in a transaction so two rapid clicks can never corrupt ordering.
async function moveToken(tokenId, direction) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const token = await Token.findById(tokenId).session(session);
    if (!token || token.status !== "WAITING") {
      throw Object.assign(new Error("Token not found or not waiting"), { status: 404 });
    }

    // "up" = move earlier in line = swap with the token at position - 1
    // "down" = move later in line = swap with the token at position + 1
    const neighborPosition = direction === "up" ? token.position - 1 : token.position + 1;

    const neighbor = await Token.findOne({
      queue: token.queue,
      status: "WAITING",
      position: neighborPosition,
    }).session(session);

    if (!neighbor) {
      // already at the front/back of the line — nothing to do
      await session.abortTransaction();
      session.endSession();
      return token;
    }

    // swap positions
    const tempPosition = token.position;
    token.position = neighbor.position;
    neighbor.position = tempPosition;

    await token.save({ session });
    await neighbor.save({ session });

    await session.commitTransaction();
    session.endSession();
    return token;
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
}

async function serveToken(tokenId) {
  const token = await Token.findById(tokenId);
  if (!token || token.status !== "WAITING") {
    throw Object.assign(new Error("Token not found or not waiting"), { status: 404 });
  }
  token.status = "SERVED";
  token.servedAt = new Date();
  await token.save();
  return token;
}

async function cancelToken(tokenId) {
  const token = await Token.findById(tokenId);
  if (!token || token.status !== "WAITING") {
    throw Object.assign(new Error("Token not found or not waiting"), { status: 404 });
  }
  token.status = "CANCELLED";
  token.cancelledAt = new Date();
  await token.save();
  return token;
}

module.exports = { addToken, moveToken, serveToken, cancelToken };
