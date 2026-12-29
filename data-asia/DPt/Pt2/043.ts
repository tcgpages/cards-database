import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガーGL" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 65,

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "相手をこんらんにする。" },
		},
		{
			name: { ja: "おそってかくれる" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、ダメージカウンターを3個のせる。のぞむなら、自分と自分についているすべてのカードを、自分の山札にもどしてよい。その場合、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678123,
				tcgplayer: 607187,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678123 },
		},
	],
	rarity: "Rare",
	dexId: [94],
	suffix: "SP",
}

export default card
