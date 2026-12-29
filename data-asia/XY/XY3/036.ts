import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "スコルピ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "尻尾の ツメで 獲物を 挟み 毒を 送りこむ。 毒が 効くまで 絶対に 放さない 執念。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくばり" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "つきさす" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564091,
				tcgplayer: 603525,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564091 },
		},
	],
	rarity: "Common",
	dexId: [451],
}

export default card
