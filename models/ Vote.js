const mongoose = require('mongoose');

// 定义投票记录结构
const voteSchema = new mongoose.Schema({
  userId: { 
    type: String, 
    required: true // 用户唯一标识
  },
  candidateId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Candidate', 
    required: true // 关联到候选人
  },
  category: { 
    type: String, 
    required: true, 
    enum: ['female', 'male'] // 投票类别
  },
  votedAt: { 
    type: Date, 
    default: Date.now // 投票时间
  }
});

// 设置唯一索引：一个用户在一个类别只能投一次票
voteSchema.index({ userId: 1, category: 1 }, { unique: true });

module.exports = mongoose.model('Vote', voteSchema);