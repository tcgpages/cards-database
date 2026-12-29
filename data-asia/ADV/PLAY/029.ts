import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "レックウザex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ドラゴンバインド" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "たつまき" },
			damage: 50,
			cost: ["Fire", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613915,
				cardmarket: 570956,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card
