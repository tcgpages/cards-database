import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "プテラex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ちていのかせき" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手をこんらんにする。" },
		},
		{
			name: { ja: "つばさでうつ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784257 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784257,
				tcgplayer: 612868,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [142],
}

export default card
