重点调整点：
	1. 状态管理 → 全部统一为 Riverpod
	2. 国际化方案 → 使用 i18n8
	3. AI助手入口 → 首页显眼入口
	4. 响应式设计 → 适应各种屏幕尺寸与旋转
	5. 补充细节 → 包含配色、交互、页面设计规范
下面是完整版手册 2.0：

🏬 商城 UI 组件与布局标准化手册 2.0
1️⃣ 总体设计原则
	1. 模块化
		○ 页面拆分独立模块（ProductCard、Carousel、ChatAssistant 等）
		○ 每个模块可复用、可拔插、可扩展
	2. 开源组件优先
		○ 核心组件使用 GetWidget、Carousel Slider、Staggered Grid、Lottie、Font Awesome、GenUI
		○ 避免重复造轮子，提高开发效率
	3. 布局规范
		○ 栅格系统 / 响应式布局
		○ 商品卡片统一尺寸与间距
		○ 按钮、文字、价格、库存信息统一样式
	4. 国际化 & 多语言
		○ 使用 i18n8 管理多语言
		○ 固定UI文本提前翻译
		○ 商品名称、描述按需翻译
		○ AI助手页面支持用户选择语言显示
	5. AI助手独立
		○ AI助手入口显示在 首页显眼位置
		○ 页面独立，不修改商城原布局
		○ 推荐商品使用 GenUI 渲染卡片
		○ 聊天返回普通文字，推荐才显示可点击商品卡片
	6. 响应式设计
		○ 支持各种屏幕尺寸和旋转
		○ 使用 LayoutBuilder + MediaQuery + Flexible / Expanded / FractionallySizedBox

2️⃣ 页面与组件映射（2.0版）
页面	核心组件	UI库/Widget	布局规范	交互说明
首页 Home	Banner轮播、推荐商品、分类入口、AI助手入口	Carousel Slider、Staggered Grid、GetWidget Card、GenUI	横向轮播Banner，高度统一，推荐商品网格 2~3 列；AI助手入口置顶或浮动显眼按钮	Banner滑动、点击跳转；AI助手点击跳转独立页面
分类页 Category	分类列表、筛选面板	GetWidget ListTile/Grid、ExpansionPanel	左侧筛选 / 右侧商品列表或顶部筛选弹窗	点击筛选，实时刷新列表
商品列表页 ProductList	商品Card、分页/无限滚动	Staggered Grid View + ProductCard	商品间距统一 8~12dp	点击商品跳转详情页；支持下拉刷新
商品详情页 ProductDetail	图片轮播、价格、规格、库存、购买按钮	Carousel Slider、GetWidget Button、Rating Bar	图片占顶部50%屏幕，规格/价格/库存统一展示	加入购物车、立即购买交互，支持IPFS图片加载动画反馈
购物车 Cart	商品条目、数量修改、总价	GetWidget Card、Stepper、Button	商品条目列表 + 底部结算栏固定	数量修改即时更新总价
结算页 Checkout	收货地址、支付方式、订单确认	GetWidget Form、Radio/Select、Button	表单分块布局，按钮固定底部	数据校验、提交触发Cloud Functions事务处理
支付页 Payment	支付方式列表、确认按钮	GetWidget ListTile、Button	按钮统一高度、颜色	支持 Stripe/PayPal/支付宝/微信支付，点击触发支付流程
订单页 OrderHistory	订单列表、状态、查看详情	Staggered Grid / ListView	订单卡片统一样式	点击可查看订单详情、物流状态
用户中心 Profile	个人信息、收货地址、密码修改	GetWidget Card、Form、Button	信息分块布局，操作按钮统一风格	表单校验，保存操作写入 Firestore
搜索页 Search	搜索框、热词、搜索结果列表	GetWidget TextField、Staggered Grid	搜索框固定顶部，结果列表网格化	支持历史搜索记录、智能推荐
收藏/心愿单 Favorites	收藏商品列表、删除按钮	Staggered Grid + ProductCard	网格布局，间距统一	点击商品跳转详情，支持批量操作
活动/促销页 Promo	活动Banner、商品推荐	Carousel Slider、Staggered Grid	Banner顶部，推荐商品网格2-3列	点击跳转活动详情或商品页
商品评价 Review	用户评分、评价列表、提交表单	RatingBar、GetWidget Card、Form	评价列表瀑布流，表单统一风格	支持上传图片，图片存储IPFS
消息通知 Notification	通知列表	ListView + Card	标题+时间+内容	点击跳转相关订单/商品
AI助手 AIPage	聊天输入框、推荐商品卡片	ChatAssistant Widget + GenUI + ProductCard	聊天区文字返回，推荐区网格或轮播展示	推荐商品可直接点击购买，聊天内容不生成UI

3️⃣ 核心UI组件库与用途（2.0版）
组件	功能	推荐库
ProductCard	商品图片、标题、价格、库存、购买按钮	GetWidget / 自定义 + GenUI
CarouselSlider	Banner轮播、商品图片轮播	Carousel Slider
StaggeredGrid	瀑布流商品列表	flutter_staggered_grid_view
RatingBar	商品评分显示	flutter_rating_bar
Button / CustomButton	添加购物车、立即购买、支付确认	GetWidget Button
ChatAssistant	AI助手聊天输入区	自定义 + GenUI
Lottie	页面加载动画、成功提示	lottie_flutter
Icon	图标统一	FontAwesome / MaterialIcons
Form / TextField	用户输入、结算页表单	GetWidget Form / Flutter原生

4️⃣ 配色规范
类型	颜色	用途
主色 Primary	#FF6F00	主要操作按钮、品牌色
次色 Secondary	#FFA000	次要操作按钮、卡片强调色
背景色 Background	#FFFFFF	页面背景
辅助色 Accent	#F5F5F5	分隔条、卡片背景
文字主色 TextPrimary	#212121	正文、标题
文字次色 TextSecondary	#757575	副标题、提示文字
警告色 Warning	#D32F2F	错误、库存不足
成功色 Success	#388E3C	操作成功提示

5️⃣ 交互规范
	1. 按钮
		○ 触摸反馈：Ripple效果
		○ 主要操作按钮使用主色，次要按钮灰色轮廓
	2. 列表/卡片
		○ 点击跳转使用波纹效果
		○ 图片加载动画使用 Lottie
	3. AI助手
		○ 聊天输入框固定底部
		○ 推荐商品卡片可直接点击下单
	4. 轮播与滚动
		○ Banner自动滚动 + 手动滑动
		○ 商品列表可下拉刷新
	5. 表单
		○ 输入实时校验
		○ 错误提示文本使用警告色

6️⃣ 响应式布局策略
	• 使用 MediaQuery + LayoutBuilder + Flexible / Expanded / FractionallySizedBox
	• 商品列表卡片网格列数动态调整：
		○ 手机竖屏：2列
		○ 手机横屏 / 平板：3-4列
		○ 大屏（Web/桌面）：4-6列
	• 保证旋转屏幕或不同尺寸设备，组件自动适配宽高和间距

7️⃣ Riverpod 状态管理
	• 每个模块独立 Provider / StateNotifier
	• 典型 Provider 示例：

final cartProvider = StateNotifierProvider<CartNotifier, List<CartItem>>((ref) {
  return CartNotifier();
});
	• 页面直接监听对应 Provider，响应数据变化
	• AI助手、商品列表、收藏夹、搜索结果等模块均使用独立 Provider

8️⃣ 数据与日志管理
	1. 数据流
		○ Firestore / IPFS / Cloud Functions
		○ 商品、用户、订单、AI交互、翻译缓存均通过 Riverpod Service 层管理
	2. 日志规范

{
  "timestamp": "2025-10-06T12:00:00Z",
  "userId": "xxx",
  "module": "AIPage/ProductDetail",
  "action": "click_buy/add_cart/search_query",
  "parameters": {"productId": "123"},
  "status": "success",
  "language": "zh"
}
	• 统一写入 Firestore logs collection
	• 便于数据统计、AI推荐优化、多语言行为分析

9️⃣ 文件目录（Riverpod版）

lib/
 ├── main.dart
 ├── app.dart                  // 路由、主题、响应式布局初始化
 ├── config/                   // API Key, Firestore路径, IPFS节点
 ├── data/
 │    ├── models/              // Product, User, Order, AIInteraction
 │    ├── repositories/        // Firestore, IPFS, AI 数据访问
 ├── features/
 │    ├── catalog/             // 商品浏览
 │    ├── product_detail/      // 商品详情
 │    ├── cart/                // 购物车
 │    ├── checkout/            // 下单支付
 │    ├── user_auth/           // 登录注册
 │    ├── ai_assist/           // AI助手独立页面
 │    ├── notifications/       // 消息通知
 │    ├── favorites/           // 收藏夹
 │    ├── reviews/             // 商品评价
 │    ├── i18n/                // 多语言资源（i18n8）
 │    └── media/               // IPFS媒体服务
 ├── providers/                // Riverpod状态管理
 │    ├── catalog_provider.dart
 │    ├── cart_provider.dart
 │    ├── ai_provider.dart
 │    ├── user_provider.dart
 │    └── notification_provider.dart
 ├── services/
 │    ├── firestore_service.dart
 │    ├── ai_service.dart
 │    ├── genui_service.dart
 │    ├── ipfs_service.dart
 │    └── cloud_function_service.dart
 ├── widgets/
 │    ├── ProductCard.dart
 │    ├── CustomButton.dart
 │    ├── ChatAssistant.dart
 │    └── CarouselWidget.dart
 ├── themes/
 │    ├── light_theme.dart
 │    └── dark_theme.dart
 └── utils/
      ├── formatters.dart
      ├── validators.dart
      └── constants.dart

✅ 总结：商城 UI 组件与布局标准化手册 2.0 重点
	• 全部使用 Riverpod 状态管理
	• 国际化采用 i18n8
	• AI助手入口显眼显示在首页，独立页面
	• 响应式布局 + 屏幕旋转适配
	• 开源UI库优先，避免重复造轮子
	• 完整配色、组件、交互、页面设计规范
	• 模块化 + 日志规范

我可以在此基础上帮你画一张完整的商城页面结构图 + UI组件对应表 + AI助手/GenUI数据流示意图，让团队直观理解模块化、组件复用、AI助手与商城页面交互。
 


 明白了，你的需求可以总结为几个关键点：
	1. 固定商城布局，AI助手为独立页面，只在推荐商品时生成可点击商品卡片（图片、价格、库存、购买按钮）。
	2. AI助手不能胡乱发挥，只有商品推荐或特定任务生成可交互UI，其余普通聊天仍返回文字。
	3. 数据记录：用户问答、搜索行为、AI互动都需要清晰记录到数据库（用于分析、优化和合规）。
	4. GenUI数据需求：AI生成的商品推荐页面必须有结构化数据输入，保证界面可控、可操作。
基于这些，我帮你整理一份 前端开发详细文档，涵盖 AI助手、GenUI集成、数据记录、模块化设计和可扩展性。

🏬 商城前端开发详细文档（包含AI助手 & GenUI）
1️⃣ 项目架构概览

lib/
 ├── main.dart                     // App入口
 ├── app.dart                      // 根结构、路由、主题管理
 ├── config/                       // API Keys, Firestore路径, IPFS节点
 ├── data/
 │    ├── models/                  // Product, User, Order, AIInteraction
 │    ├── repositories/            // 数据访问层 (Firestore + IPFS + AI)
 ├── features/
 │    ├── catalog/                 // 商品浏览模块
 │    ├── cart/                    // 购物车模块
 │    ├── checkout/                // 支付/订单模块
 │    ├── ai_assist/               // AI助手模块（独立页面）
 │    ├── profile/                 // 用户中心
 │    ├── notifications/           // FCM推送模块
 │    └── media/                   // IPFS媒体管理
 ├── providers/                    // Riverpod状态管理
 │    ├── catalog_provider.dart
 │    ├── cart_provider.dart
 │    ├── ai_provider.dart
 │    ├── user_provider.dart
 │    ├── notification_provider.dart
 ├── services/
 │    ├── firestore_service.dart
 │    ├── ai_service.dart
 │    ├── genui_service.dart        // 负责生成商品卡片界面
 │    ├── ipfs_service.dart
 │    ├── cloud_function_service.dart
 │    ├── notification_service.dart
 ├── widgets/                      // 可重用UI组件
 │    ├── ProductCard.dart
 │    ├── CustomButton.dart
 │    ├── ChatAssistant.dart
 ├── themes/                       // UI主题模板
 │    ├── light_theme.dart
 │    ├── dark_theme.dart
 └── utils/
      ├── formatters.dart
      ├── validators.dart
      └── constants.dart
特点：
	• AI助手独立页面，不影响主商城布局
	• 所有服务层封装接口，UI只负责展示
	• Provider集中管理状态，模块化可拔插
	• GenUI服务只在商品推荐任务中生成可操作商品卡片

2️⃣ AI助手模块设计
2.1 功能模块
	1. 聊天模式
		○ 用户自由输入，AI返回文本
		○ 数据记录到 Firestore：用户ID、时间戳、问题内容、AI回答
	2. 商品推荐模式
		○ 用户输入需求或点击推荐按钮
		○ AI调用 ai_service 返回推荐商品列表（结构化数据）
		○ genui_service 生成 商品卡片 Widget列表
		○ 展示图片、价格、库存、立即购买按钮
		○ 用户点击购买 → 调用 Cloud Functions → 更新 Firestore
	3. 数据记录
		○ AI问答和搜索记录：

{
  "userId": "xxx",
  "timestamp": "2025-10-06T12:00:00Z",
  "interactionType": "chat" | "search" | "recommendation",
  "query": "用户输入内容",
  "aiResponse": "AI文字回答或推荐列表",
  "selectedProducts": ["productId1", "productId2"]
}
		○ 存入 Firestore collection: ai_interactions

3️⃣ GenUI集成方案
3.1 数据要求
AI推荐商品数据（输入给 GenUI）：

{
  "products": [
    {
      "id": "123",
      "name": "运动鞋",
      "price": 129.99,
      "stock": 20,
      "image": "ipfs://Qm...",
      "purchaseAction": "function_reference_or_route"
    },
    ...
  ],
  "layout": "grid",   // 或 carousel
  "theme": "default",
  "cta": "立即购买"
}
原则：
	• 只在推荐任务生成界面
	• UI组件可控、可操作
	• 不生成其他页面或修改App布局
3.2 GenUI工作流程
	1. ai_service生成推荐数据（包含 Firestore商品信息 + IPFS图片hash）
	2. 调用 genui_service.generateProductCards(recommendationData)
	3. 返回 Flutter Widget列表
	4. 在 AI助手独立页面展示
	5. 用户操作触发绑定事件（购买/加入购物车）

4️⃣ 数据记录设计
	1. 聊天记录
		○ Collection: ai_interactions
		○ 字段: userId, timestamp, query, aiResponse, interactionType = "chat"
	2. 搜索记录
		○ Collection: search_history
		○ 字段: userId, timestamp, searchQuery, resultsReturned
	3. 商品推荐交互
		○ Collection: ai_interactions
		○ 字段: userId, timestamp, query, recommendedProducts, selectedProducts
	4. 可追溯性
		○ 每条AI生成商品推荐有唯一 interactionId
		○ 用户点击购买时记录 interactionId → 关联推荐来源

5️⃣ 前端UI规范（AI助手页面）
	• 页面独立，固定布局不影响主App
	• 核心组件：
		○ ProductCard：图片、标题、价格、库存、立即购买按钮
		○ ScrollableGrid：动态展示推荐列表
		○ ChatAssistantBar：AI聊天输入区域
	• 交互：
		○ 点击商品 → 调用 Cloud Functions 下单
		○ 滑动推荐列表 → 自动加载更多

6️⃣ 模块化原则
	• AI助手模块独立：features/ai_assist
	• Service层封装AI逻辑 + GenUI生成：ai_service.dart + genui_service.dart
	• 状态管理：ai_provider.dart
	• UI与业务分离：Widgets只负责展示，事件绑定Service层

7️⃣ 总结关键点
	1. AI助手独立页面，App布局不变
	2. 商品推荐可视化，点击即可购买
	3. AI文字聊天仍返回文本
	4. 用户问答、搜索和推荐行为完整记录
	5. GenUI只生成推荐商品卡片，输入结构化数据可控
	6. 模块化设计，可扩展，可拔插
	7. 安全购买流程由 Cloud Functions + Firestore 控制

✅ 这份文档可以直接交给开发团队落地，实现 固定商城 + AI助手独立可视化推荐 + 数据记录 + GenUI模块化生成。
