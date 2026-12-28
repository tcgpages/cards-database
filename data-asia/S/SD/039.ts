import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ネイティ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "器用に 木の幹を 駆け登る。 枝先に できた 新しい 木の芽を 好んで ついばむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さきどり" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481889,
				tcgplayer: 594946,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [177],
}

export default card
