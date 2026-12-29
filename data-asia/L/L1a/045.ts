import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ドンファン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "するどく かたい キバと さらに がんじょうな ひふでの たいあたりは いえをも こわすほど。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴマゾウ" },

	attacks: [
		{
			name: { ja: "いわとばし" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
		{
			name: { ja: "ダブルスピン" },
			damage: "70×",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×70ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669959,
				tcgplayer: 608048,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669959,
				tcgplayer: 608139,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [232],
}

export default card
