import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "キノガッサ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "毒の 胞子を ばらまき 吸いこんで 苦しむ 相手に 強烈な パンチを くらわせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "キノココ" },

	attacks: [
		{
			name: { ja: "ばくれつパンチ" },
			damage: "40+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "メガトンキック" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless"],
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
				cardmarket: 563842,
				tcgplayer: 603652,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563842,
				tcgplayer: 603652,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [286],
}

export default card
