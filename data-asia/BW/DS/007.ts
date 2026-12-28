import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "コモルー" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "硬い 殻の 中では 細胞が 変化を 始めている。進化する 瞬間に 殻が はがれ落ちる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タツベイ" },

	attacks: [
		{
			name: { ja: "はねとばす" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 50,
			cost: ["Fire", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569194,
				tcgplayer: 602830,
			},
		},
	],
	rarity: "None",
	dexId: [372],
}

export default card
