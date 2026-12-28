import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ウォーターアロー" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。" },
		},
		{
			name: { ja: "タイダルウェーブ" },
			damage: "50+",
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784040 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784040,
				tcgplayer: 612536,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [382],
}

export default card
