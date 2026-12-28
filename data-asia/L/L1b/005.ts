import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "パラセクト" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "せなかの キノコが そだつほど ばらまかれる キノコのほうしの こうかは きょうりょくになる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パラス" },

	attacks: [
		{
			name: { ja: "スリープドレイン" },
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。このポケモンのHPを「40」回復する。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless"],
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
				cardmarket: 669998,
				tcgplayer: 608240,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669998,
				tcgplayer: 608311,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [47],
}

export default card
