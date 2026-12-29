import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ミブリム",
		'zh-tw': "迷布莉姆"
	},

	illustrator: "Sekio",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "サイコショット",
			'zh-tw': "精神射擊"
		},

		damage: 20,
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
	description: { ja: "人気の ない 場所が 好き。 強い 感情を 感じとると 一目散に 逃げ出してしまう。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587909,
				tcgplayer: 595759,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595760 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [856]
}

export default card