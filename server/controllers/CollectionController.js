import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';
import Collection from '../models/Collection.js';
import { serializeCollection } from '../serializers/collection.js';
import {
  disableCollectionSharing,
  enableCollectionSharing,
  getCollections,
  removeCollection,
  requireOwnCollection,
} from '../services/collections.js';
import { validateCollectionInput, validateId } from '../validators/collection-validator.js';

export async function getAll(req, res) {
  const collections = await getCollections(req.userId);
  return res.json(collections.map(serializeCollection));
}

export async function getOne(req, res) {
  const [collection] = await getCollections(req.userId, req.params.id);
  if (!collection) throw new HttpError(404, 'List not found', { code: ApiErrorCode.COLLECTION_NOT_FOUND });
  return res.json(serializeCollection(collection));
}

export async function create(req, res) {
  const data = validateCollectionInput(req.body);
  const collection = await Collection.create({ ...data, userId: req.userId });
  return res.status(201).json(serializeCollection(collection));
}

export async function update(req, res) {
  const id = validateId(req.params.id);
  const data = validateCollectionInput(req.body, { partial: true });
  const collection = await Collection.findOneAndUpdate(
    { _id: id, userId: req.userId },
    { $set: data },
    { new: true, runValidators: true },
  );
  if (!collection) throw new HttpError(404, 'List not found', { code: ApiErrorCode.COLLECTION_NOT_FOUND });
  const [summary] = await getCollections(req.userId, id);
  if (!summary) throw new HttpError(404, 'List not found', { code: ApiErrorCode.COLLECTION_NOT_FOUND });
  return res.json(serializeCollection(summary));
}

export const getSharing = async (req, res) => {
  const collection = await requireOwnCollection(req.userId, req.params.id);

  return res.json({ shareToken: collection.shareToken ?? null });
};

export const enableSharing = async (req, res) => {
  await enableCollectionSharing(req.userId, req.params.id);

  return res.json({ isShared: true });
};

export const disableSharing = async (req, res) => {
  await disableCollectionSharing(req.userId, req.params.id);

  return res.json({ isShared: false });
};

export async function remove(req, res) {
  await removeCollection(req.userId, req.params.id);
  return res.status(204).end();
}
