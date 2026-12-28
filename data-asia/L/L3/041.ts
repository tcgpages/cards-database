import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ニドキング" },
	illustrator: "match",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "パワーあふれる ふとい シッポは しめつけた あいての せぼねも かんたんに へしおってしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーノ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "スタミナフェロモン" },
			effect: { ja: "このポケモンの最大HPは、自分の場の「ニドクイン」の数×20ぶん大きくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ポイズンホーン" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668826,
				tcgplayer: 608417,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668826 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668826 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668826 },
		},
	],
	rarity: "Holo Rare",
	dexId: [34],
}

export default card
