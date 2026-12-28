import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ウォーグル",
		'zh-tw': "勇士雄鷹",
		th: "วอร์เกิล"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: {
		ja: "血の気が 多く 荒っぽいので ガラルの 運び屋の 座は アーマーガアに 奪われた。",
		'zh-tw': "性情粗暴、血氣方剛，因此被鋼鎧鴉奪走了伽勒爾運送員的地位。",
		th: "เลือดร้อนและหยาบคายจึงถูกอาร์เมอร์การ์ชิงตำแหน่งผู้ขนส่งแห่งกาลาร์ไป"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ゆうもうなツメ",
			'zh-tw': "勇猛之爪",
			th: "กรงเล็บองอาจ"
		},

		effect: {
			ja: "相手のバトルポケモンが進化ポケモンなら、60ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為進化寶可夢，則增加60點傷害。",
			th: "ถ้าโปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามเป็นโปเกมอนวิวัฒนาการ การโจมตีนี้จะเพิ่มแดเมจอีก 60"
		},

		damage: "30+",
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ブレイブバード",
			'zh-tw': "勇鳥猛攻",
			th: "เบรฟเบิร์ด"
		},

		effect: {
			ja: "このポケモンにも50ダメージ。",
			'zh-tw': "這隻寶可夢也受到50點傷害。",
			th: "โปเกมอนตัวนี้ก็จะได้รับแดเมจ 50 ด้วย"
		},

		damage: 150,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "ワシボン" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570427 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [628]
}

export default card