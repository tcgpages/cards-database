import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル マッスグマ",
		'zh-tw': "伽勒爾 直衝熊"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: {
		ja: "とても 好戦的な 性質。 自分より 格上の 相手にも 平気で 挑む むこうみず。",
		'zh-tw': "有著十分好戰的性情。即使是比自己強的對手 也會魯莽地發起挑戰。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "うしろげり",
			'zh-tw': "後踢"
		},

		damage: 30,
		cost: ["Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "ガラル ジグザグマ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587975,
				tcgplayer: 595835,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [264]
}

export default card