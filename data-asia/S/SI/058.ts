import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "コータス",
		'zh-tw': "煤炭龜"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひをふく",
			'zh-tw': "吹火"
		},

		effect: {
			ja: "コインを1回投げオモテなら、30ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加30點傷害。"
		},

		damage: "30+",
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ガードプレス",
			'zh-tw': "防守壓制"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。",
			'zh-tw': "在下個對手的回合，這隻寶可夢受到招式的傷害「-30」點。"
		},

		damage: 90,
		cost: ["Fire", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	description: { ja: "甲羅の 中で 石炭を 燃やし エネルギーに している。 ピンチの ときは 黒い ススを 噴き出す。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587768,
				tcgplayer: 595588,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			thirdParty: { tcgplayer: 595588 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [324]
}

export default card