import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "クルミル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "タマゴから かえると ハハコモリに 服を 作ってもらい 着せられる。 フードで 頭を 隠して 寝る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "いとをはく" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569991,
				tcgplayer: 600831,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569991,
				tcgplayer: 600831,
			},
		},
	],
	rarity: "Common",
	dexId: [540],
}

export default card
