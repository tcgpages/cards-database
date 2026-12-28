import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "メタング" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ダンバル" },
	level: 28,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "メタルフロート" },
			effect: { ja: "このポケモンに鋼エネルギーがついているなら、このポケモンのにげるエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコキネシス" },
			damage: "40+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "相手のエネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677620,
				tcgplayer: 607456,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677620 },
		},
	],
	rarity: "Uncommon",
	dexId: [375],
}

export default card
