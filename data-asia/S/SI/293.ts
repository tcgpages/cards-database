import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ハガネール",
		'zh-tw': "大鋼蛇"
	},

	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 190,
	types: ["Metal"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "こうてつスイング",
			'zh-tw': "鋼鐵橫掃"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×80ダメージ。",
			'zh-tw': "擲2次硬幣，造成正面出現的次數×80點傷害。"
		},

		damage: "80×",
		cost: ["Colorless", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ヘビーインパクト",
			'zh-tw': "重磅衝擊"
		},

		damage: 200,
		cost: ["Metal", "Metal", "Metal", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "土と 一緒に 飲みこんだ 鉄分が 溜まっていって 体が 変化したとも 考えられる。" },
	evolveFrom: { ja: "イワーク" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588003,
				tcgplayer: 595876,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [208]
}

export default card