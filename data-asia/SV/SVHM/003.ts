import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "逐電犬",
		th: "พัลส์วัน",
		id: "Boltund"
	},

	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: {
		'zh-tw': "會製造電能，並傳送到腳上作為奔跑時的輔助動力。 能不眠不休地奔跑三天三夜。",
		th: "ผลิตไฟฟ้าส่งไปที่อุ้งเท้าเพื่อช่วยในการวิ่ง สามารถวิ่งได้สามวันสามคืนโดยไม่ต้องหยุดพัก",
		id: "Boltund menghasilkan listrik yang dialirkan ke kakinya untuk dukungan saat berlari. Pokémon ini dapat terus berlari tanpa istirahat selama tiga hari tiga malam."
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "輸電衝刺",
			th: "ส่งกระแสไฟพุ่งพรวด",
			id: "Lari Kencang Mengirim Listrik"
		},

		effect: {
			'zh-tw': "從自己的牌庫選擇最多2張「基本【雷】能量」卡，以任意方式附於備戰寶可夢身上。並且重洗牌庫。",
			th: "เลือกการ์ด [พลังงานพื้นฐาน[สายฟ้า]] ได้สูงสุด 2 ใบจากสำรับการ์ดฝ่ายเรา ติดที่โปเกมอนบนเบนช์ตามชอบ แล้วสับสำรับการ์ด",
			id: "Pilih paling banyak 2 lembar Energi Dasar {Listrik} dari Deck sendiri, lalu kenakan sesukanya pada Pokémon Cadangan. Kemudian, kocok Deck."
		},

		damage: 50,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "H"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "かがやくゲッコウガ" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "忍者のように 神出鬼没。  素早い 動きで 翻弄しつつ  水の 手裏剣で 切り裂く。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かくしふだ" },
			effect: { ja: "自分の番に、自分の手札からエネルギーを1枚トラッシュするなら、1回使える。自分の山札を2枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "げっこうしゅりけん" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュし、相手のポケモン2匹に、それぞれ90ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 752321,
				tcgplayer: 588752,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [658],
}

export const localized = { ja }
export default card