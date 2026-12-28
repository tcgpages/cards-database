import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "カイリューFB" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "マッハブロー" },
			damage: 20,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手がSPポケモンなら、このワザのダメージは「80」になる。" },
		},
		{
			name: { ja: "きょだいなしっぽ" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677624,
				tcgplayer: 607449,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677624,
				tcgplayer: 607449,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [149],
	suffix: "SP",
}

export default card
