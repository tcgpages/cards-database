import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "クルマユ",
		'zh-tw': "寶包繭"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: {
		ja: "葉っぱで 体を 包みこんで 寒さを 防ぐ。 手近な 落ち葉を 食べながら 森を 移動する。",
		'zh-tw': "用葉子包裹身體來抵禦寒冷。一邊吃著身旁的落葉，一邊在森林裡移動。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ころばす",
			'zh-tw': "打滾"
		},

		effect: {
			ja: "コインを1回投げオモテなら、20ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加20點傷害。"
		},

		damage: "10+",
		cost: ["Grass"]
	}, {
		name: {
			ja: "タネばくだん",
			'zh-tw': "種子炸彈"
		},

		damage: 60,
		cost: ["Grass", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "クルミル" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570468 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [541]
}

export default card