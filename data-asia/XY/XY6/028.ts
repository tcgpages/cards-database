import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ジュペッタ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "強い おん念が ぬいぐるみを ポケモンに 変えた。 口を 開けると のろいの エネルギーが 逃げていく。" },
	stage: "Stage1",
	evolveFrom: { ja: "カゲボウズ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）進化" },
			effect: { ja: "このカードは、最初の自分の番や出したばかりのポケモンからでも、手札から進化できる。" },
		},
	],

	attacks: [
		{
			name: { ja: "しんかジャマー" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、相手は手札からポケモンを出して進化させられない。" },
		},
		{
			name: { ja: "ふかくのろう" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンにダメカンを5個のせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563637,
				tcgplayer: 603812,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563637,
				tcgplayer: 603812,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [354],
}

export default card
