import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "デルビル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "様々な 鳴き声を 使い分け 仲間と コミュニケーションしながら 狩りを おこなう 賢さを持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "やみのキバ" },
			damage: 30,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604883,
				cardmarket: 568980,
			},
		},
	],
	rarity: "None",
	dexId: [228],
}

export default card
