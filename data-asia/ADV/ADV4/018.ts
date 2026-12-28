import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ブレイズキック" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "かさいりゅう" },
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }, { type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784220,
				tcgplayer: 612870,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784220 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [257],
}

export default card
