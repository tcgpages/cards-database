import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "シェイミEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "セットアップ" },
			effect: { ja: "この特性は、このカードを手札からベンチに出したとき、1回使える。自分の手札が6枚になるように、山札を引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "スカイリターン" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンと、ついているすべてのカードを、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563672,
				tcgplayer: 603860,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563672,
				tcgplayer: 603860,
			},
		},
	],
	rarity: "Double rare",
	dexId: [492],
}

export default card
