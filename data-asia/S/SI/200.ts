import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "テブリム",
		'zh-tw': "提布莉姆"
	},

	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "スパイラルドレイン",
			'zh-tw': "螺旋吸取"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。",
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		damage: 30,
		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "頭の房で 相手を 殴り 黙らせる。 プロボクサーさえ 一発 ＫＯの 破壊力。" },
	evolveFrom: { ja: "ミブリム" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587910,
				tcgplayer: 595761,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595762 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [857]
}

export default card