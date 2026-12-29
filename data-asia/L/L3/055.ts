import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "てつの ツノの ながさで ボスゴドラの ねんれいが わかる。 やま ひとつを なわばりに する。" },
	stage: "Stage2",
	evolveFrom: { ja: "コドラ" },

	attacks: [
		{
			name: { ja: "きずをえぐる" },
			damage: "40+",
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手のバトルポケモンにダメカンがのっているなら、40ダメージを追加。" },
		},
		{
			name: { ja: "ガードクロー" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668840,
				tcgplayer: 608431,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668840 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668840 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668840 },
		},
	],
	rarity: "Holo Rare",
	dexId: [306],
}

export default card
