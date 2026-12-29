import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "キモリ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "テールクラッシュ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676138,
				tcgplayer: 607728,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676138 },
		},
	],
	rarity: "Common",
	dexId: [252],
}

export default card
