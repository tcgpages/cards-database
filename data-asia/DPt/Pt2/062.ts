import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ハガネールGL" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],
	stage: "Basic",
	level: 38,

	attacks: [
		{
			name: { ja: "じこしゅうふく" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュの鋼エネルギーを1枚、自分につける。その後、自分のダメージカウンターを1個とる。" },
		},
		{
			name: { ja: "しめあげる" },
			damage: "30+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、50ダメージを追加し、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678142,
				tcgplayer: 607217,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678142,
				tcgplayer: 607217,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [208],
	suffix: "SP",
}

export default card
