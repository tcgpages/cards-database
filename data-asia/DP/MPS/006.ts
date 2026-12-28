import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "水の都のラティオス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "みずのみやこの まもりがみと よばれる。 おおつなみによる まちのききをすくった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リフレッシュ" },
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とり、特殊状態をすべて回復させる。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566546,
				tcgplayer: 613780,
			},
		},
	],
	rarity: "None",
	dexId: [381],
}

export default card
