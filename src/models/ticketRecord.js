import mongoose from 'mongoose';

const ticketRecordSchema = new mongoose.Schema(
  {
    guildId: { type: String, required: true, index: true },
    channelId: { type: String, required: true, unique: true },
    ownerId: { type: String, required: true, index: true },
    panelId: { type: String },
    optionValue: { type: String },
    optionLabel: { type: String },
    status: { type: String, enum: ['active', 'closed'], default: 'active', index: true },
    claimedBy: { type: String },
    closedBy: { type: String },
    closedAt: { type: Date },
    rating: { type: Number, min: 1, max: 5 },
    ratedAt: { type: Date }
  },
  { timestamps: true }
);

ticketRecordSchema.index({ guildId: 1, status: 1, createdAt: -1 });

ticketRecordSchema.index({ guildId: 1, ownerId: 1, status: 1 });

export const TicketRecord = mongoose.model('TicketRecord', ticketRecordSchema);
