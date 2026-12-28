import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "メェークル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "人と 暮らすようになった 最初の ポケモンと 言われる。 穏やかな 性格の ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みちびく" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札からサポートを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564499,
				tcgplayer: 603087,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564499,
				tcgplayer: 603087,
			},
		},
	],
	rarity: "Common",
	dexId: [672],
}

export default card
