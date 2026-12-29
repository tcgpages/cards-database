import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ホイーガ",
		'zh-tw': "車輪毬",
		th: "วีกา"
	},

	illustrator: "hatachu",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: {
		ja: "普段は 動かないが 襲われると 高速 回転して 走り回り 体当たりで 反撃するのだ。",
		'zh-tw': "平時雖然一動也不動。但遇襲時就會高速旋轉四處奔馳，並以身體撞擊來反擊。",
		th: "ปกติจะไม่ขยับตัวแต่ถ้าถูกเล่นงานเมื่อไหร่ จะโต้กลับด้วยการหมุนตัวด้วยความเร็วสูงแล้วเอาตัวพุ่งชน"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "どくばり",
			'zh-tw': "毒針",
			th: "เหล็กในพิษ"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。",
			th: "ทำให้โปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามเป็นสภาวะ [พิษ]"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ころがりタックル",
			'zh-tw': "滾動衝撞",
			th: "กลิ้งโจมตี"
		},

		damage: 50,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "フシデ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570416 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [544]
}

export default card