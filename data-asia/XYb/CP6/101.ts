import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ナッシー[Exeggutor]" },
	illustrator: "Dr.Ooyama",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },

	attacks: [
		{
			name: { ja: "ふみつけ[Stomp]" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。Flip a coin. If heads, this attack does 10 more damage." },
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
				cardmarket: 562557,
				tcgplayer: 606104,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [103],
}

export default card
