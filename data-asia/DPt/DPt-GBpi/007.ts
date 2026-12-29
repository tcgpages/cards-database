import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "いつも まるめている みみを いきおいよく のばすと おおきな いわも かんたんに こわせる。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "とびはねる" },
			cost: ["Colorless"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "プチドレイン" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678420,
				tcgplayer: 608969,
			},
		},
	],
	rarity: "None",
	dexId: [427],
}

export default card
