import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "メタグロスV",
		'zh-tw': "巨金怪V"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "バレットパンチ",
			'zh-tw': "子彈拳"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×20ダメージ追加。",
			'zh-tw': "擲2次硬幣，增加正面出現的次數×20點傷害。"
		},

		damage: "20+",
		cost: ["Metal"]
	}, {
		name: {
			ja: "シンクロハンマー",
			'zh-tw': "同步之錘"
		},

		effect: {
			ja: "このポケモンと相手のバトルポケモンについているエネルギーの数が同じなら、90ダメージ追加。",
			'zh-tw': "若這隻寶可夢與對手的戰鬥寶可夢，身上附加的能量數量相同，則增加90點傷害。"
		},

		damage: "60+",
		cost: ["Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588011,
				tcgplayer: 595884,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 595884 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [376]
}

export default card