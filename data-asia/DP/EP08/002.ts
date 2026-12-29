import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ハヤシガメ" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "こうらは つちが かたまった もの。じゅもくに なった みを ついばみに やってくる ポケモンも いる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナエトル" },
	level: "23",

	attacks: [
		{
			name: { ja: "たねまき" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の手札の草エネルギーを1枚、自分のポケモンにつける。" },
		},
		{
			name: { ja: "のしかかり" },
			damage: 40,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690683,
				tcgplayer: 609354,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690683,
				tcgplayer: 609354,
			},
		},
	],
	rarity: "None",
	dexId: [388],
}

export default card
