import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ドリュウズ",
		'zh-tw': "龍頭地鼠"
	},

	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "メタルクロー",
			'zh-tw': "金屬爪"
		},

		damage: 50,
		cost: ["Metal", "Colorless"]
	}, {
		name: {
			ja: "がんせきふうじ",
			'zh-tw': "岩石封鎖"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、にげられない。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢無法撤退。"
		},

		damage: 120,
		cost: ["Metal", "Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "別名 ドリルキング。 地中を 掘り進む 速度は 時速１５０キロに 達する。" },
	evolveFrom: { ja: "モグリュー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588014,
				tcgplayer: 595887,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [530]
}

export default card