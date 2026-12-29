import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "トゲピー" },
	illustrator: "HiRON",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "寝ている トゲピーを うまく 立たせることが できれば 幸せに なれるとの 言い伝えがある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "てんしのキッス" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手は山札を1枚引く。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562762,
				tcgplayer: 605580,
			},
		},
	],
	rarity: "None",
	dexId: [175],
}

export default card
