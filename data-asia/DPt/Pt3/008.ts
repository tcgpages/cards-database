import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ヤンヤンマ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "エアスラッシュ" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げウラなら、自分のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677530,
				tcgplayer: 607465,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677530 },
		},
	],
	rarity: "Uncommon",
	dexId: [193],
}

export default card
