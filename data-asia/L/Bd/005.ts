import { Card } from "../../../interfaces"
import Set from "../Bd"

const card: Card = {
	set: Set,
	name: { ja: "チェリンボ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "ちいさな たまに つまった えいようぶんを すいとって しんかの エネルギーに するのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669879,
				tcgplayer: 609459,
			},
		},
	],
	rarity: "None",
	dexId: [420],
}

export default card
