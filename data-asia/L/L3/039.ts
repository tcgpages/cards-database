import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ブーピッグ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "あいてを あやつる ときの ふしぎな ステップは むかし がいこくで だいりゅうこうした ことが ある。" },
	stage: "Stage1",
	evolveFrom: { ja: "バネブー" },

	attacks: [
		{
			name: { ja: "サイコロック" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "次の相手の番、相手はポケパワーを使えない。" },
		},
		{
			name: { ja: "ベンチをあやつる" },
			damage: "40×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンの数ぶんコインを投げ、ウラ×40ダメージ。コインは相手が投げる。このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668824,
				tcgplayer: 608415,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668824 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668824 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668824 },
		},
	],
	rarity: "Rare",
	dexId: [326],
}

export default card
