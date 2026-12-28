import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "バネブー",
		'zh-tw': "跳跳豬"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "とびだしヘッド",
			'zh-tw': "魯莽頭擊"
		},

		damage: 10,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "パワージェム",
			'zh-tw': "力量寶石"
		},

		damage: 30,
		cost: ["Psychic", "Colorless"]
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
	description: { ja: "尻尾で 飛び跳ねて 心臓を 動かしている。 パールルの 作った 真珠を 頭に 乗せている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587888,
				tcgplayer: 595737,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [325]
}

export default card