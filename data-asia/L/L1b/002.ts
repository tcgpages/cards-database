import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "トランセル" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "いっしょうけんめい そとがわの カラをかため しんかの じゅんびで やわらかい からだを まもっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャタピー" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "グリーンシールド" },
			effect: { ja: "自分の場の草ポケモン全員の弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かくばる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 669995,
				tcgplayer: 608237,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669995,
				tcgplayer: 608308,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [11],
}

export default card
